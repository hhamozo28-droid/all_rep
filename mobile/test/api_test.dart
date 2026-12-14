import 'package:flutter_test/flutter_test.dart';

import 'package:dordoc_mobile/api.dart';

void main() {
  test('parses foldered specialty links for detail tabs', () {
    final specialty = Specialty.fromJson({
      'id': 'specialty-id',
      'code': 'HRT04Q',
      'name': 'التخصص',
      'modules': 1,
      'lessons': 2,
      'filesCount': 1,
      'links': [],
      'otherLinks': [
        {
          'name': 'HRT04Q/plan.pdf',
          'folder': 'مخططات المقاييس',
          'url': 'https://archive.org/download/example/plan.pdf',
        },
      ],
    });

    expect(specialty.links, isEmpty);
    expect(specialty.otherLinks, hasLength(1));
    expect(specialty.otherLinks.single.index, 0);
    expect(specialty.otherLinks.single.folder, 'مخططات المقاييس');
    expect(specialty.otherLinks.single.displayName, 'plan.pdf');
  });
}
