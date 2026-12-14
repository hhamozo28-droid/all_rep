import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:open_filex/open_filex.dart';
import 'package:path_provider/path_provider.dart';

import '../api.dart';
import '../deep_link.dart';
import '../strings.dart';
import '../program_track.dart';
import '../theme.dart';
import 'admin_settings_screen.dart';

enum _AccountAction { adminSettings, logout, delete }

/// Compares dotted version strings (e.g. "1.7.0") numerically.
int _versionPart(String segment) {
  final match = RegExp(r'^(\d+)').firstMatch(segment);
  return match == null ? 0 : int.parse(match.group(1)!);
}

bool _isNewerVersion(String latest, String current) {
  final a = current.split('.');
  final b = latest.split('.');
  final n = a.length > b.length ? a.length : b.length;
  for (var i = 0; i < n; i++) {
    final x = i < a.length ? _versionPart(a[i]) : 0;
    final y = i < b.length ? _versionPart(b[i]) : 0;
    if (x != y) return y > x;
  }
  return false;
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key, required this.onSignedOut});

  final VoidCallback onSignedOut;

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen>
    with SingleTickerProviderStateMixin {
  late final TabController _tabs = TabController(length: 3, vsync: this);

  DownloadStatus? _status;
  bool _statusError = false;
  List<AppNotification> _notifications = const [];

  @override
  void initState() {
    super.initState();
    Api.instance.onUnauthorized = _handleUnauthorized;
    DeepLinkService.instance.register(_consumeDeepLink);
    _refreshStatus();
    _loadNotifications();
    _maybeShowWelcome().then((_) async {
      await _maybeShowNotification();
      await _maybeShowUpdate();
    });
  }

  @override
  void dispose() {
    Api.instance.onUnauthorized = null;
    DeepLinkService.instance.unregister(_consumeDeepLink);
    _tabs.dispose();
    super.dispose();
  }

  void _handleUnauthorized() {
    if (!mounted) return;
    widget.onSignedOut();
  }

  Future<void> _refreshStatus() async {
    try {
      final status = await Api.instance.downloadStatus();
      if (!mounted) return;
      setState(() {
        _status = status;
        _statusError = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() => _statusError = true);
    }
  }

  Future<void> _maybeShowWelcome() async {
    try {
      final message = await Api.instance.unseenWelcome();
      if (message == null || !mounted) return;
      await showDialog<void>(
        context: context,
        builder: (context) => AlertDialog(
          title: const Text(welcomeTitle),
          content: Text(message, style: const TextStyle(height: 1.6)),
          actions: [
            FilledButton(
              onPressed: () => Navigator.of(context).pop(),
              child: const Text(ok),
            ),
          ],
        ),
      );
      await Api.instance.markWelcomeSeen();
    } catch (_) {
      // A welcome message is never worth blocking the app for.
    }
  }

  Future<void> _maybeShowNotification() async {
    try {
      final items = await Api.instance.notifications();
      final unread = items.where((item) => !item.read).toList();
      if (unread.isEmpty || !mounted) return;
      // Delete the messages as soon as they are displayed so a notification is
      // never shown twice on this account.
      final marking = Future.wait(
        unread.map((item) => Api.instance.markNotificationsRead(id: item.id)),
      );
      await showDialog<void>(
        context: context,
        builder: (context) => AlertDialog(
          title: const Text(notifications),
          content: SizedBox(
            width: double.maxFinite,
            child: ListView.separated(
              shrinkWrap: true,
              itemCount: unread.length,
              separatorBuilder: (_, __) => const Divider(height: 12),
              itemBuilder: (context, index) => Text(
                unread[index].message,
                style: const TextStyle(height: 1.6),
              ),
            ),
          ),
          actions: [
            FilledButton(
              onPressed: () => Navigator.of(context).pop(),
              child: const Text(close),
            ),
          ],
        ),
      );
      await marking;
      await _loadNotifications();
    } catch (_) {
      // Notifications must never block the catalog.
    }
  }

  Future<void> _maybeShowUpdate() async {
    try {
      final info = await Api.instance.latestVersion();
      final latest = (info['version'] as String?)?.trim() ?? '';
      if (latest.isEmpty || !_isNewerVersion(latest, appVersion) || !mounted) {
        return;
      }
      final page = (info['page'] as String?) ?? '/download';
      await showDialog<void>(
        context: context,
        builder: (context) => AlertDialog(
          title: const Row(
            children: [
              Icon(Icons.system_update_rounded, color: AppTheme.primary),
              SizedBox(width: 8),
              Text(updateAvailable),
            ],
          ),
          content: Text('$updateAvailableBody\n\n$appVersion → $latest',
              style: const TextStyle(height: 1.6)),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(),
              child: const Text(close),
            ),
            FilledButton(
              onPressed: () async {
                final uri = Uri.parse(Api.absolute(page));
                Navigator.of(context).pop();
                await launchUrl(uri, mode: LaunchMode.externalApplication);
              },
              child: const Text(updateNow),
            ),
          ],
        ),
      );
    } catch (_) {
      // Update checks are advisory and must never block the catalog.
    }
  }

  Future<void> _loadNotifications() async {
    try {
      final items = await Api.instance.notifications();
      if (!mounted) return;
      setState(() => _notifications = items);
    } catch (_) {
      // Offline: keep the last known list.
    }
  }

  Future<void> _showNotifications() async {
    await _loadNotifications();
    if (!mounted) return;
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: Row(
          children: [
            const Icon(Icons.notifications_none_rounded, size: 22),
            const SizedBox(width: 8),
            const Text(notifications),
            const Spacer(),
            IconButton(
              tooltip: close,
              onPressed: () => Navigator.of(context).pop(),
              icon: const Icon(Icons.close, size: 20),
            ),
          ],
        ),
        content: SizedBox(
          width: double.maxFinite,
          child: _notifications.isEmpty
              ? const Text(noNotifications)
              : ListView.separated(
                  shrinkWrap: true,
                  itemCount: _notifications.length,
                  separatorBuilder: (_, __) => const Divider(height: 12),
                  itemBuilder: (context, index) {
                    final item = _notifications[index];
                    return Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Icon(
                          item.read ? Icons.mail_outline : Icons.mail,
                          size: 18,
                          color: item.read ? AppTheme.muted : AppTheme.primary,
                        ),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Text(
                            item.message,
                            style: TextStyle(
                              height: 1.5,
                              fontWeight: item.read
                                  ? FontWeight.normal
                                  : FontWeight.w700,
                            ),
                          ),
                        ),
                        const SizedBox(width: 10),
                        IconButton(
                          tooltip: close,
                          onPressed: () async {
                            await Api.instance
                                .markNotificationsRead(id: item.id);
                            await _loadNotifications();
                          },
                          icon: const Icon(Icons.close, size: 18),
                        ),
                      ],
                    );
                  },
                ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text(close),
          ),
          FilledButton(
            onPressed: () async {
              await Api.instance.markNotificationsRead();
              if (!context.mounted) return;
              Navigator.of(context).pop();
              await _loadNotifications();
            },
            child: const Text(markAllRead),
          ),
        ],
      ),
    );
    // The list was displayed: delete its messages so they never reappear.
    if (_notifications.isNotEmpty) {
      try {
        await Api.instance.markNotificationsRead();
        await _loadNotifications();
      } catch (_) {
        // Offline: keep the last known list.
      }
    }
  }

  void _showLimit() {
    if (!mounted) return;
    ScaffoldMessenger.of(context)
      ..hideCurrentSnackBar()
      ..showSnackBar(const SnackBar(content: Text(limitReached)));
  }

  void _snack(String message) {
    if (!mounted) return;
    ScaffoldMessenger.of(context)
      ..hideCurrentSnackBar()
      ..showSnackBar(SnackBar(content: Text(message)));
  }

  /// A specialty link can resolve to a share page (gofile) instead of a file.
  /// Open it in the browser so the user can download there.
  Future<void> _openExternal(String url) async {
    final uri = Uri.tryParse(url);
    if (uri == null ||
        !await launchUrl(uri, mode: LaunchMode.externalApplication)) {
      if (mounted) _snack(saveFailed);
    }
  }

  /// Opens a shared deep link inside the app with the signed-in session.
  Future<void> _consumeDeepLink(String token) async {
    try {
      final directory = await getTemporaryDirectory();
      final downloaded = await Api.instance.deliverGrant(
        '/api/dl/$token',
        directory: directory,
      );
      final result = await OpenFilex.open(downloaded.path);
      if (!mounted) return;
      if (result.type != ResultType.done) {
        _snack('$saveFailed: ${result.message}');
      }
      await _refreshStatus();
    } on ExternalLinkException catch (e) {
      await _openExternal(e.url);
      await _refreshStatus();
    } on ApiException catch (e) {
      if (e.code == 'maintenance' || e.status == 503) {
        if (mounted) _snack(maintenanceMessage);
        await _refreshStatus();
        return;
      }
      if (e.status == 401) {
        widget.onSignedOut();
        return;
      }
      if (!mounted) return;
      if (e.status == 410) {
        _snack(linkUsed);
      } else {
        _snack(networkError);
      }
      await _refreshStatus();
    } catch (_) {
      if (mounted) _snack(saveFailed);
    }
  }

  Future<void> _logout() async {
    await Api.instance.logout();
    if (!mounted) return;
    widget.onSignedOut();
  }

  Future<void> _deleteAccount() async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text(deleteAccount),
        content:
            const Text(deleteAccountConfirm, style: TextStyle(height: 1.6)),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text(cancel),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: const Text(confirm),
          ),
        ],
      ),
    );
    if (confirmed != true) return;
    try {
      await Api.instance.deleteAccount();
      if (!mounted) return;
      widget.onSignedOut();
    } on ApiException catch (e) {
      if (!mounted) return;
      if (e.status == 401) {
        widget.onSignedOut();
        return;
      }
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text(networkError)),
      );
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text(networkError)),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      appBar: AppBar(
        title: const Text(appName),
        actions: [
          IconButton(
            tooltip: notifications,
            onPressed: () => _showNotifications(),
            icon: Badge(
              isLabelVisible: _notifications.any((n) => !n.read),
              label: Text('${_notifications.where((n) => !n.read).length}'),
              child: const Icon(Icons.notifications_none_rounded),
            ),
          ),
          PopupMenuButton<_AccountAction>(
            tooltip: appName,
            icon: const Icon(Icons.account_circle_outlined),
            onSelected: (action) {
              switch (action) {
                case _AccountAction.adminSettings:
                  Navigator.of(context).push(
                    MaterialPageRoute(
                      builder: (_) => const AdminSettingsScreen(),
                    ),
                  );
                  break;
                case _AccountAction.logout:
                  _logout();
                  break;
                case _AccountAction.delete:
                  _deleteAccount();
                  break;
              }
            },
            itemBuilder: (context) => [
              const PopupMenuItem(
                value: _AccountAction.adminSettings,
                child: Text(adminSettings),
              ),
              const PopupMenuItem(
                value: _AccountAction.logout,
                child: Text(logout),
              ),
              PopupMenuItem(
                value: _AccountAction.delete,
                child: Text(
                  deleteAccount,
                  style: TextStyle(color: theme.colorScheme.error),
                ),
              ),
            ],
          ),
        ],
      ),
      body: Column(
        children: [
          _buildBalance(theme),
          Material(
            color: Colors.white,
            child: TabBar(
              controller: _tabs,
              labelColor: theme.colorScheme.primary,
              unselectedLabelColor: theme.colorScheme.onSurfaceVariant,
              indicatorColor: theme.colorScheme.primary,
              tabs: const [
                Tab(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(Icons.grid_view_rounded,
                          size: 20, color: Color(0xFF0E6F5C)),
                      SizedBox(height: 3),
                      Text(specialtiesTab,
                          style: TextStyle(
                              color: Color(0xFF0E6F5C),
                              fontSize: 12,
                              fontWeight: FontWeight.w600)),
                    ],
                  ),
                ),
                Tab(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(Icons.menu_book_rounded,
                          size: 20, color: Color(0xFFB45309)),
                      SizedBox(height: 3),
                      Text(guidesTab,
                          style: TextStyle(
                              color: Color(0xFFB45309),
                              fontSize: 12,
                              fontWeight: FontWeight.w600)),
                    ],
                  ),
                ),
                Tab(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(Icons.school_outlined,
                          size: 20, color: Color(0xFF6D28D9)),
                      SizedBox(height: 3),
                      Text(programsTab,
                          style: TextStyle(
                              color: Color(0xFF6D28D9),
                              fontSize: 12,
                              fontWeight: FontWeight.w600)),
                    ],
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: TabBarView(
              controller: _tabs,
              children: [
                _SpecialtiesTab(
                  onConsumed: _refreshStatus,
                  onLimit: _showLimit,
                  exhausted: _status?.exhausted ?? false,
                ),
                _GuidesTab(
                  onConsumed: _refreshStatus,
                  onLimit: _showLimit,
                  exhausted: _status?.exhausted ?? false,
                ),
                const _ProgramsTab(),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildBalance(ThemeData theme) {
    final status = _status;
    final exhausted = status?.exhausted ?? false;

    String label;
    if (status == null) {
      label = _statusError ? error : loading;
    } else if (status.limit == null) {
      label = '$downloadsLeft: $unlimited';
    } else {
      final left = status.limit! - status.downloads;
      label = '$downloadsLeft: ${left < 0 ? 0 : left} / ${status.limit}';
    }

    return Container(
      width: double.infinity,
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          colors: [AppTheme.primaryDark, AppTheme.primary],
          begin: Alignment.topRight,
          end: Alignment.bottomLeft,
        ),
        borderRadius: BorderRadius.only(
          bottomLeft: Radius.circular(26),
          bottomRight: Radius.circular(26),
        ),
      ),
      padding: const EdgeInsets.fromLTRB(18, 16, 18, 20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.all(9),
                decoration: BoxDecoration(
                  color: Colors.white.withOpacity(0.16),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: const Icon(Icons.menu_book_rounded,
                    color: Colors.white, size: 24),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  appName,
                  style:
                      theme.textTheme.titleLarge?.copyWith(color: Colors.white),
                ),
              ),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(
                    tagline,
                    style: theme.textTheme.bodySmall
                        ?.copyWith(color: Colors.white70),
                  ),
                  Text(
                    'v$appVersion',
                    style: theme.textTheme.bodySmall
                        ?.copyWith(color: Colors.white70),
                  ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 14),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withOpacity(0.08),
                  blurRadius: 12,
                  offset: const Offset(0, 4),
                ),
              ],
            ),
            child: Row(
              children: [
                Icon(
                  Icons.account_balance_wallet_outlined,
                  color: exhausted ? AppTheme.danger : AppTheme.primary,
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    label,
                    style: theme.textTheme.titleMedium?.copyWith(
                      color: exhausted ? AppTheme.danger : AppTheme.ink,
                    ),
                  ),
                ),
                if (exhausted)
                  Text(
                    limitReached,
                    style: theme.textTheme.bodySmall
                        ?.copyWith(color: AppTheme.danger),
                  ),
                IconButton(
                  tooltip: retry,
                  visualDensity: VisualDensity.compact,
                  onPressed: _refreshStatus,
                  icon: const Icon(Icons.refresh,
                      size: 20, color: AppTheme.primary),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ProgramsTab extends StatefulWidget {
  const _ProgramsTab();

  @override
  State<_ProgramsTab> createState() => _ProgramsTabState();
}

class _ProgramsTabState extends State<_ProgramsTab> {
  final _search = TextEditingController();
  List<Program> _programs = [];
  String _kindFilter = 'all';
  bool _error = false;
  bool _loading = true;
  bool _isAdmin = false;
  final Set<String> _busyIds = {};

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    setState(() {
      _loading = true;
      _error = false;
    });
    try {
      final programs = await Api.instance.programs();
      if (!mounted) return;
      final admin = await Api.instance.hasAdminSession();
      if (!mounted) return;
      setState(() {
        _programs = programs;
        _loading = false;
        _isAdmin = admin;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _error = true;
        _loading = false;
      });
    }
  }

  List<Program> _visible() {
    final query = _search.text.trim().toLowerCase();
    return _programs.where((p) {
      final matchesQuery = query.isEmpty ||
          [p.title, p.code, p.fileName]
              .any((v) => v.toLowerCase().contains(query));
      final matchesKind = _kindFilter == 'all' || p.kind == _kindFilter;
      return matchesQuery && matchesKind;
    }).toList();
  }

  void _snack(String message) {
    final messenger = ScaffoldMessenger.of(context);
    messenger.hideCurrentSnackBar();
    messenger.showSnackBar(SnackBar(content: Text(message)));
  }

  Future<void> _openArchive(Program program) async {
    final uri = Uri.tryParse(program.archiveUrl);
    if (uri == null ||
        !await launchUrl(uri, mode: LaunchMode.externalApplication)) {
      if (mounted) _snack(saveFailed);
    }
  }

  Future<void> _copyLink(Program program) async {
    await Clipboard.setData(ClipboardData(text: program.archiveUrl));
    if (mounted) _snack(copiedLink);
  }

  Future<void> _deleteProgram(Program program) async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text(deleteConfirm),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text(cancel),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: const Text(confirm),
          ),
        ],
      ),
    );
    if (confirmed != true) return;
    setState(() {
      _busyIds.add(program.id);
    });
    try {
      await Api.instance.deleteProgram(program.id);
      if (!mounted) return;
      setState(() {
        _programs = _programs.where((p) => p.id != program.id).toList();
      });
    } catch (_) {
      if (!mounted) return;
      _snack(networkError);
    } finally {
      if (mounted) {
        setState(() {
          _busyIds.remove(program.id);
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_error && _programs.isEmpty) {
      return _ErrorView(onRetry: _load);
    }
    final items = _visible();
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(12, 12, 12, 4),
          child: TextField(
            controller: _search,
            onChanged: (_) => setState(() {}),
            decoration: InputDecoration(
              hintText: programsSearchHint,
              prefixIcon: const Icon(Icons.search_rounded),
              suffixIcon: _search.text.isEmpty
                  ? null
                  : IconButton(
                      tooltip: close,
                      onPressed: () => setState(() => _search.clear()),
                      icon: const Icon(Icons.close, size: 18),
                    ),
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
          child: Wrap(
            spacing: 6,
            children: [
              ChoiceChip(
                label: const Text(kindAll),
                selected: _kindFilter == 'all',
                onSelected: (_) => setState(() => _kindFilter = 'all'),
              ),
              ChoiceChip(
                label: const Text(peKind),
                selected: _kindFilter == 'pe',
                onSelected: (_) => setState(() => _kindFilter = 'pe'),
              ),
              ChoiceChip(
                label: const Text(peappKind),
                selected: _kindFilter == 'peapp',
                onSelected: (_) => setState(() => _kindFilter = 'peapp'),
              ),
            ],
          ),
        ),
        Expanded(
          child: _loading
              ? const Center(child: CircularProgressIndicator())
              : items.isEmpty
                  ? _EmptyView(
                      text: _programs.isEmpty ? noProgramsYet : noResults,
                      onRefresh: _load,
                    )
                  : RefreshIndicator(
                      onRefresh: _load,
                      child: ListView.separated(
                        padding: const EdgeInsets.all(12),
                        physics: const AlwaysScrollableScrollPhysics(),
                        itemCount: items.length,
                        separatorBuilder: (_, __) => const SizedBox(height: 10),
                        itemBuilder: (context, index) =>
                            _programCard(items[index]),
                      ),
                    ),
        ),
      ],
    );
  }

  Widget _programCard(Program program) {
    final theme = Theme.of(context);
    final busy = _busyIds.contains(program.id);
    final kindLabel = program.kind == 'peapp' ? peappKind : peKind;
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                  decoration: BoxDecoration(
                    color: AppTheme.primarySoft,
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Text(
                    program.code,
                    textDirection: TextDirection.ltr,
                    style: theme.textTheme.labelMedium?.copyWith(
                      fontWeight: FontWeight.w800,
                      color: AppTheme.primaryDark,
                    ),
                  ),
                ),
                const SizedBox(width: 6),
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                  decoration: BoxDecoration(
                    color: AppTheme.primarySoft,
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Text(
                    kindLabel,
                    style: const TextStyle(
                      color: AppTheme.primaryDark,
                      fontSize: 10,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
                const Spacer(),
                if (busy)
                  const Padding(
                    padding: EdgeInsets.all(8),
                    child: CircularProgressIndicator(strokeWidth: 2),
                  )
                else if (_isAdmin)
                  IconButton(
                    tooltip: deleteConfirm,
                    onPressed: () => _deleteProgram(program),
                    icon: const Icon(
                      Icons.delete_outline,
                      size: 20,
                      color: AppTheme.danger,
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 8),
            Text(
              program.title,
              style: theme.textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.w800,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              program.fileName,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
              ),
            ),
            const SizedBox(height: 10),
            Text(
              program.size > 0 ? formatBytes(program.size) : unknownSize,
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
              ),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                OutlinedButton.icon(
                  onPressed: () => _openArchive(program),
                  icon: const Icon(Icons.open_in_new_rounded, size: 18),
                  label: const Text(viewLink),
                ),
                const SizedBox(width: 8),
                OutlinedButton.icon(
                  onPressed: () => _copyLink(program),
                  icon: const Icon(Icons.link_rounded, size: 18),
                  label: const Text(copyLink),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _SpecialtiesTab extends StatefulWidget {
  const _SpecialtiesTab({
    required this.onConsumed,
    required this.onLimit,
    required this.exhausted,
  });

  final Future<void> Function() onConsumed;
  final VoidCallback onLimit;
  final bool exhausted;

  @override
  State<_SpecialtiesTab> createState() => _SpecialtiesTabState();
}

class _SpecialtiesTabState extends State<_SpecialtiesTab> {
  final _search = TextEditingController();
  List<Specialty>? _items;
  String _trackFilter = 'all';
  bool _error = false;
  bool _busy = false;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  Future<void> _load({bool keepList = false}) async {
    if (!keepList) {
      setState(() {
        _items = null;
        _error = false;
      });
    }
    try {
      final items = await Api.instance.specialties();
      if (!mounted) return;
      setState(() {
        _items = items;
        _error = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() => _error = true);
    }
  }

  void _snack(String message) {
    if (!mounted) return;
    ScaffoldMessenger.of(context)
      ..hideCurrentSnackBar()
      ..showSnackBar(SnackBar(content: Text(message)));
  }

  Future<void> _openExternal(String url) async {
    final uri = Uri.tryParse(url);
    if (uri == null ||
        !await launchUrl(uri, mode: LaunchMode.externalApplication)) {
      if (mounted) _snack(saveFailed);
    }
  }

  Future<void> _openLink(
    Specialty item,
    int linkIndex, {
    bool other = false,
  }) async {
    if (_busy) return;
    setState(() => _busy = true);
    try {
      final grantPath = await Api.instance.trackSpecialty(
        item.id,
        linkIndex,
        other: other,
      );
      await widget.onConsumed();
      final directory = await getTemporaryDirectory();
      final downloaded = await Api.instance.deliverGrant(
        grantPath,
        directory: directory,
      );
      final result = await OpenFilex.open(downloaded.path);
      if (!mounted) return;
      if (result.type != ResultType.done) {
        _snack('$saveFailed: ${result.message}');
      }
    } on ExternalLinkException catch (e) {
      await _openExternal(e.url);
    } on ApiException catch (e) {
      if (e.code == 'maintenance' || e.status == 503) {
        _snack(maintenanceMessage);
      } else if (e.status == 403) {
        widget.onLimit();
        await widget.onConsumed();
      } else if (e.status == 410) {
        _snack(linkUsed);
        await widget.onConsumed();
      } else {
        _snack(networkError);
      }
    } catch (_) {
      _snack(networkError);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_error && _items == null) {
      return _ErrorView(onRetry: () => _load());
    }
    final items = _items;
    if (items == null) {
      return const Center(child: CircularProgressIndicator());
    }
    if (items.isEmpty) {
      return _EmptyView(text: emptySpecialties, onRefresh: () => _load());
    }
    final query = _search.text.trim().toLowerCase();
    final visible = query.isEmpty
        ? items
        : items
            .where((s) =>
                s.code.toLowerCase().contains(query) ||
                s.name.toLowerCase().contains(query))
            .toList();
    final shown = _trackFilter == 'all'
        ? visible
        : visible
            .where((s) => trackOf(s.code, s.track) == _trackFilter)
            .toList();
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(12, 12, 12, 4),
          child: TextField(
            controller: _search,
            onChanged: (_) => setState(() {}),
            decoration: InputDecoration(
              hintText: searchHint,
              prefixIcon: const Icon(Icons.search_rounded),
              suffixIcon: _search.text.isEmpty
                  ? null
                  : IconButton(
                      tooltip: close,
                      onPressed: () => setState(() => _search.clear()),
                      icon: const Icon(Icons.close, size: 18),
                    ),
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
          child: Wrap(
            spacing: 6,
            children: [
              ChoiceChip(
                label: const Text(trackAll),
                selected: _trackFilter == 'all',
                onSelected: (_) => setState(() => _trackFilter = 'all'),
              ),
              ...trackKeys.map(
                (key) => ChoiceChip(
                  label: Text(trackLabel(key)),
                  selected: _trackFilter == key,
                  selectedColor: trackColor(key).withValues(alpha: 0.20),
                  onSelected: (_) => setState(() => _trackFilter = key),
                ),
              ),
            ],
          ),
        ),
        Expanded(
          child: shown.isEmpty
              ? const Center(
                  child:
                      Text(noResults, style: TextStyle(color: AppTheme.muted)))
              : RefreshIndicator(
                  onRefresh: () => _load(keepList: true),
                  child: ListView.separated(
                    padding: const EdgeInsets.all(12),
                    physics: const AlwaysScrollableScrollPhysics(),
                    itemCount: shown.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 10),
                    itemBuilder: (context, index) =>
                        _specialtyCard(shown[index]),
                  ),
                ),
        ),
      ],
    );
  }

  Widget _specialtyCard(Specialty item) {
    final theme = Theme.of(context);
    final track = trackOf(item.code, item.track);
    final trackHex = trackColor(track);
    return Card(
      child: InkWell(
        borderRadius: BorderRadius.circular(18),
        onTap: () => Navigator.of(context).push(
          MaterialPageRoute<void>(
            builder: (_) => _SpecialtyDetailScreen(
              item: item,
              onOpenLink: (index, other) =>
                  _openLink(item, index, other: other),
              exhausted: widget.exhausted,
            ),
          ),
        ),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Container(
                    padding:
                        const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                    decoration: BoxDecoration(
                      color: AppTheme.primarySoft,
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: Text(
                      item.code,
                      textDirection: TextDirection.ltr,
                      style: theme.textTheme.labelMedium?.copyWith(
                        fontWeight: FontWeight.w800,
                        color: AppTheme.primaryDark,
                        letterSpacing: 0.5,
                      ),
                    ),
                  ),
                  const SizedBox(width: 6),
                  Container(
                    padding:
                        const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                    decoration: BoxDecoration(
                      color: trackHex,
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: Text(
                      trackLabel(track),
                      style: const TextStyle(
                          color: Colors.white,
                          fontSize: 10,
                          fontWeight: FontWeight.w700),
                    ),
                  ),
                  const Spacer(),
                  const Icon(Icons.chevron_left_rounded,
                      color: AppTheme.accent, size: 24),
                ],
              ),
              const SizedBox(height: 8),
              Text(
                item.name,
                style: theme.textTheme.titleMedium?.copyWith(
                  fontWeight: FontWeight.w800,
                ),
              ),
              const SizedBox(height: 10),
              Wrap(
                spacing: 8,
                runSpacing: 6,
                children: [
                  _statChip(theme, '$modulesLabel: ${item.modules}'),
                  _statChip(theme, '$lessonsLabel: ${item.lessons}'),
                  _statChip(theme, '$filesLabel: ${item.filesCount}'),
                ],
              ),
              const SizedBox(height: 10),
              Text(
                specialtyDetailsHint,
                style: theme.textTheme.bodySmall
                    ?.copyWith(color: AppTheme.primary),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _statChip(ThemeData theme, String label) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: AppTheme.primarySoft,
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: AppTheme.line),
      ),
      child: Text(
        label,
        style: theme.textTheme.labelSmall?.copyWith(
          fontWeight: FontWeight.w700,
          color: AppTheme.primaryDark,
        ),
      ),
    );
  }
}

class _SpecialtyDetailScreen extends StatefulWidget {
  const _SpecialtyDetailScreen({
    required this.item,
    required this.onOpenLink,
    required this.exhausted,
  });

  final Specialty item;
  final Future<void> Function(int linkIndex, bool other) onOpenLink;
  final bool exhausted;

  @override
  State<_SpecialtyDetailScreen> createState() => _SpecialtyDetailScreenState();
}

class _SpecialtyDetailScreenState extends State<_SpecialtyDetailScreen> {
  late Specialty _item;
  bool _loading = true;
  bool _loadError = false;
  int? _busyLink;
  bool _busyOther = false;

  @override
  void initState() {
    super.initState();
    _item = widget.item;
    _loadDetails();
  }

  Future<void> _loadDetails() async {
    setState(() {
      _loading = true;
      _loadError = false;
    });
    try {
      final item = await Api.instance.specialtyDetails(widget.item.id);
      if (!mounted) return;
      setState(() {
        _item = item;
        _loading = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _loadError = true;
        _loading = false;
      });
    }
  }

  String _linkLabel(int index) {
    if (index == 0) return sheetsLink;
    if (index == 1) return notesLink;
    return '$linkTab ${index + 1}';
  }

  List<_SpecialtyLinkTab> _tabsFor(Specialty item) {
    final tabs = <_SpecialtyLinkTab>[
      for (final index in item.links)
        _SpecialtyLinkTab(
          label: _linkLabel(index),
          links: [
            _SpecialtyDownloadLink(
              index: index,
              name: _linkLabel(index),
              other: false,
            ),
          ],
        ),
    ];
    final folders = <String, List<SpecialtyOtherLink>>{};
    for (final link in item.otherLinks) {
      folders.putIfAbsent(link.folder, () => []).add(link);
    }
    for (final folder in folders.entries) {
      tabs.add(
        _SpecialtyLinkTab(
          label: folder.key.isEmpty ? filesLabel : folder.key,
          links: [
            for (final link in folder.value)
              _SpecialtyDownloadLink(
                index: link.index,
                name: link.displayName,
                other: true,
              ),
          ],
        ),
      );
    }
    return tabs;
  }

  Future<void> _openLink(_SpecialtyDownloadLink link) async {
    if (_busyLink != null || widget.exhausted) return;
    setState(() {
      _busyLink = link.index;
      _busyOther = link.other;
    });
    try {
      await widget.onOpenLink(link.index, link.other);
    } finally {
      if (mounted) {
        setState(() {
          _busyLink = null;
          _busyOther = false;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final item = _item;
    if (_loading) {
      return Scaffold(
        appBar: AppBar(title: Text(item.name)),
        body: const Center(child: CircularProgressIndicator()),
      );
    }
    if (_loadError) {
      return Scaffold(
        appBar: AppBar(title: Text(item.name)),
        body: Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Text(networkError),
              const SizedBox(height: 12),
              OutlinedButton(
                onPressed: _loadDetails,
                child: const Text(retry),
              ),
            ],
          ),
        ),
      );
    }

    final tabs = _tabsFor(item);
    return DefaultTabController(
      length: tabs.isEmpty ? 1 : tabs.length,
      child: Scaffold(
        appBar: AppBar(
          title: Text(item.name, maxLines: 1, overflow: TextOverflow.ellipsis),
        ),
        body: Column(
          children: [
            Card(
              margin: const EdgeInsets.fromLTRB(12, 12, 12, 8),
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      item.code,
                      textDirection: TextDirection.ltr,
                      style: Theme.of(context).textTheme.titleMedium?.copyWith(
                            color: AppTheme.primary,
                            fontWeight: FontWeight.w800,
                          ),
                    ),
                    const SizedBox(height: 12),
                    Wrap(
                      spacing: 8,
                      runSpacing: 6,
                      children: [
                        _detailStat('$modulesLabel: ${item.modules}'),
                        _detailStat('$lessonsLabel: ${item.lessons}'),
                        _detailStat('$filesLabel: ${item.filesCount}'),
                      ],
                    ),
                  ],
                ),
              ),
            ),
            if (tabs.isEmpty)
              const Expanded(
                child: Center(
                  child: Padding(
                    padding: EdgeInsets.all(24),
                    child: Text(emptySpecialtyLinks),
                  ),
                ),
              )
            else ...[
              Material(
                color: Colors.white,
                child: TabBar(
                  isScrollable: tabs.length > 2,
                  tabs: [
                    for (final tab in tabs)
                      Tab(text: '${tab.label} (${tab.links.length})'),
                  ],
                ),
              ),
              Expanded(
                child: TabBarView(
                  children: [
                    for (final tab in tabs) _linkPanel(tab),
                  ],
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  Widget _detailStat(String label) {
    return Chip(
      visualDensity: VisualDensity.compact,
      label: Text(label),
    );
  }

  Widget _linkPanel(_SpecialtyLinkTab tab) {
    return ListView.separated(
      padding: const EdgeInsets.all(12),
      itemCount: tab.links.length,
      separatorBuilder: (_, __) => const SizedBox(height: 8),
      itemBuilder: (context, index) {
        final link = tab.links[index];
        final busy = _busyLink == link.index && _busyOther == link.other;
        return Card(
          child: Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                Expanded(
                  child: Text(
                    link.name,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: Theme.of(context).textTheme.bodyMedium,
                  ),
                ),
                const SizedBox(width: 12),
                FilledButton(
                  onPressed: (_busyLink != null || widget.exhausted)
                      ? null
                      : () => _openLink(link),
                  child: busy
                      ? const SizedBox(
                          width: 18,
                          height: 18,
                          child: CircularProgressIndicator(
                            strokeWidth: 2,
                            color: Colors.white,
                          ),
                        )
                      : const Text(download),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

class _SpecialtyLinkTab {
  const _SpecialtyLinkTab({required this.label, required this.links});

  final String label;
  final List<_SpecialtyDownloadLink> links;
}

class _SpecialtyDownloadLink {
  const _SpecialtyDownloadLink({
    required this.index,
    required this.name,
    required this.other,
  });

  final int index;
  final String name;
  final bool other;
}

class _GuidesTab extends StatefulWidget {
  const _GuidesTab({
    required this.onConsumed,
    required this.onLimit,
    required this.exhausted,
  });

  final Future<void> Function() onConsumed;
  final VoidCallback onLimit;
  final bool exhausted;

  @override
  State<_GuidesTab> createState() => _GuidesTabState();
}

class _GuidesTabState extends State<_GuidesTab> {
  List<Guide>? _items;
  bool _error = false;
  String? _busyId;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load({bool keepList = false}) async {
    if (!keepList) {
      setState(() {
        _items = null;
        _error = false;
      });
    }
    try {
      final items = await Api.instance.guides();
      if (!mounted) return;
      setState(() {
        _items = items;
        _error = false;
      });
    } catch (e) {
      // Kept as a breadcrumb for device logs; the UI stays friendly.
      debugPrint('dordoc: guides load failed: $e');
      if (!mounted) return;
      setState(() => _error = true);
    }
  }

  void _snack(String message) {
    if (!mounted) return;
    ScaffoldMessenger.of(context)
      ..hideCurrentSnackBar()
      ..showSnackBar(SnackBar(content: Text(message)));
  }

  Future<void> _openExternal(String url) async {
    final uri = Uri.tryParse(url);
    if (uri == null ||
        !await launchUrl(uri, mode: LaunchMode.externalApplication)) {
      if (mounted) _snack(saveFailed);
    }
  }

  String _fileNameFor(Guide guide) {
    var stem = guide.fileName.trim();
    if (stem.toLowerCase().endsWith('.pdf')) {
      stem = stem.substring(0, stem.length - 4);
    }
    if (stem.isEmpty) stem = guide.title.trim();
    stem = stem.replaceAll(RegExp(r'[\\/:*?"<>|]'), '_');
    if (stem.isEmpty) stem = 'guide';
    if (stem.length > 60) stem = stem.substring(0, 60);
    final prefix = guide.id.split('-').first;
    return '${prefix}_$stem.pdf';
  }

  Future<void> _handleGuide(Guide guide, {required bool download}) async {
    if (_busyId != null) return;
    setState(() => _busyId = guide.id);
    try {
      final grantPath =
          await Api.instance.trackGuide(guide.id, download: download);
      await widget.onConsumed();
      final directory = download
          ? await getApplicationDocumentsDirectory()
          : await getTemporaryDirectory();
      final downloaded = await Api.instance.deliverGrant(
        grantPath,
        directory: directory,
        preferredName: _fileNameFor(guide),
      );
      final result = await OpenFilex.open(downloaded.path);
      if (!mounted) return;
      if (result.type == ResultType.done) {
        if (download) _snack(fileSaved);
      } else {
        _snack('$saveFailed: ${result.message}');
      }
    } on ExternalLinkException catch (e) {
      await _openExternal(e.url);
    } on ApiException catch (e) {
      if (!mounted) return;
      if (e.code == 'maintenance' || e.status == 503) {
        _snack(maintenanceMessage);
      } else if (e.status == 403) {
        widget.onLimit();
        await widget.onConsumed();
      } else if (e.status == 410) {
        _snack(linkUsed);
        await widget.onConsumed();
      } else {
        _snack(networkError);
      }
    } catch (_) {
      if (mounted) _snack(saveFailed);
    } finally {
      if (mounted) setState(() => _busyId = null);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_error && _items == null) {
      return _ErrorView(onRetry: () => _load());
    }
    final items = _items;
    if (items == null) {
      return const Center(child: CircularProgressIndicator());
    }
    if (items.isEmpty) {
      return _EmptyView(text: emptyGuides, onRefresh: () => _load());
    }
    return RefreshIndicator(
      onRefresh: () => _load(keepList: true),
      child: ListView.separated(
        padding: const EdgeInsets.all(12),
        physics: const AlwaysScrollableScrollPhysics(),
        itemCount: items.length,
        separatorBuilder: (_, __) => const SizedBox(height: 10),
        itemBuilder: (context, index) => _guideCard(items[index]),
      ),
    );
  }

  Widget _guideCard(Guide guide) {
    final theme = Theme.of(context);
    final busy = _busyId == guide.id;
    final disabled = _busyId != null || widget.exhausted;
    return Card(
      elevation: 0,
      color: Colors.white,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: BorderSide(color: theme.dividerColor),
      ),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Icon(
                  Icons.picture_as_pdf_outlined,
                  color: theme.colorScheme.error,
                  size: 22,
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    guide.title,
                    maxLines: 3,
                    overflow: TextOverflow.ellipsis,
                    style: theme.textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 6),
            Text(
              '${formatBytes(guide.size)} · ${guide.downloads}',
              textDirection: TextDirection.ltr,
              textAlign: TextAlign.right,
              style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
              ),
            ),
            const SizedBox(height: 10),
            Row(
              children: [
                FilledButton.icon(
                  onPressed: disabled
                      ? null
                      : () => _handleGuide(guide, download: false),
                  icon: busy
                      ? const SizedBox(
                          height: 16,
                          width: 16,
                          child: CircularProgressIndicator(strokeWidth: 2),
                        )
                      : const Icon(Icons.visibility_outlined, size: 18),
                  label: const Text(open),
                ),
                const SizedBox(width: 8),
                OutlinedButton.icon(
                  onPressed: disabled
                      ? null
                      : () => _handleGuide(guide, download: true),
                  icon: const Icon(Icons.download_outlined, size: 18),
                  label: const Text(download),
                ),
              ],
            ),
            if (busy) ...[
              const SizedBox(height: 8),
              Text(
                preparingFile,
                style: theme.textTheme.bodySmall?.copyWith(
                  color: theme.colorScheme.primary,
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}

class _ErrorView extends StatelessWidget {
  const _ErrorView({required this.onRetry});

  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.cloud_off_outlined, size: 42),
            const SizedBox(height: 12),
            const Text(error, textAlign: TextAlign.center),
            const SizedBox(height: 12),
            OutlinedButton(onPressed: onRetry, child: const Text(retry)),
          ],
        ),
      ),
    );
  }
}

class _EmptyView extends StatelessWidget {
  const _EmptyView({required this.text, required this.onRefresh});

  final String text;
  final VoidCallback onRefresh;

  @override
  Widget build(BuildContext context) {
    return RefreshIndicator(
      onRefresh: () async => onRefresh(),
      child: ListView(
        physics: const AlwaysScrollableScrollPhysics(),
        padding: const EdgeInsets.all(24),
        children: [
          const SizedBox(height: 80),
          const Icon(Icons.inbox_outlined, size: 42),
          const SizedBox(height: 12),
          Text(text, textAlign: TextAlign.center),
        ],
      ),
    );
  }
}

String formatBytes(int bytes) {
  if (bytes <= 0) return '—';
  final mb = bytes / (1024 * 1024);
  if (mb >= 1) {
    return '${mb.toStringAsFixed(mb >= 10 ? 0 : 1)} MB';
  }
  final kb = bytes / 1024;
  return '${kb.toStringAsFixed(0)} KB';
}
