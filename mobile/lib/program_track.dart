import 'package:flutter/material.dart';

import 'strings.dart';

/// Program category keys shared with the web platform.
const trackKeys = ['app', 'pe', 'p', 'q', 'default'];

const Map<String, String> _aliases = {
  'app': 'app',
  'تمهين': 'app',
  'pe': 'pe',
  'إقامي': 'pe',
  'اقامي': 'pe',
  'p': 'p',
  'معابر': 'p',
  'q': 'q',
  'كفاءة مهنية': 'q',
  'default': 'default',
  'تكوين': 'default',
  'عادي': 'default',
};

String? normalizeTrack(dynamic value) {
  if (value == null) return null;
  final key = value.toString().trim().toLowerCase();
  if (key.isEmpty) return null;
  return _aliases[key];
}

String? trackFromCode(String code) {
  final token = code.trim().split(RegExp(r'\s+')).first;
  final match = RegExp(r'(App|PE|P|Q)$', caseSensitive: false).firstMatch(token);
  if (match == null) return null;
  switch (match.group(1)!.toUpperCase()) {
    case 'APP':
      return 'app';
    case 'PE':
      return 'pe';
    case 'P':
      return 'p';
    case 'Q':
      return 'q';
    default:
      return null;
  }
}

String trackOf(String code, String? stored) =>
    normalizeTrack(stored) ?? trackFromCode(code) ?? 'default';

Color trackColor(String key) {
  switch (key) {
    case 'app':
      return const Color(0xFF2563EB);
    case 'pe':
      return const Color(0xFF7C3AED);
    case 'p':
      return const Color(0xFFEA580C);
    case 'q':
      return const Color(0xFF059669);
    default:
      return const Color(0xFF64748B);
  }
}

String trackLabel(String key) {
  switch (key) {
    case 'app':
      return trackApp;
    case 'pe':
      return trackPe;
    case 'p':
      return trackP;
    case 'q':
      return trackQ;
    default:
      return trackDefault;
  }
}
