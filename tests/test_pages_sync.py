import unittest

from deployment.sync_pages import TARGET, render


class PagesSyncTests(unittest.TestCase):
    def test_pages_frontend_matches_app_frontend(self):
        self.assertEqual(TARGET.read_text(encoding='utf-8'), render(),
                         'deployment/pages/index.html is out of date; run python deployment/sync_pages.py')


if __name__ == '__main__':
    unittest.main()
