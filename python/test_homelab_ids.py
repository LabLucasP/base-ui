import json
import pathlib
import re
import unittest

import homelab_ids as ids

VECTORS = json.loads((pathlib.Path(__file__).parent.parent / 'contracts' / 'id-vectors.json').read_text())


class IdsTest(unittest.TestCase):
    def test_formato(self):
        for _ in range(200):
            self.assertRegex(ids.new_id('pc'), r'^pc-[0-9a-f]{8}$')

    def test_tag_invalida(self):
        for bad in ['p', 'pecas', 'PC', 'p1', '']:
            with self.assertRaises(ValueError):
                ids.new_id(bad)

    def test_vetores(self):
        for v in VECTORS['valid']:
            self.assertEqual(ids.parse_id(v)[2], v)
        for v in VECTORS['invalid']:
            self.assertIsNone(ids.parse_id(v))
        for raw, out in VECTORS['normalize']:
            self.assertEqual(ids.parse_id(raw)[2], out)

    def test_colisao(self):
        calls = []
        self.assertTrue(ids.new_unique_id('aud', lambda c: len(calls.append(c) or calls) < 3).startswith('aud-'))
        with self.assertRaises(RuntimeError):
            ids.new_unique_id('aud', lambda c: True, attempts=3)


if __name__ == '__main__':
    unittest.main()
