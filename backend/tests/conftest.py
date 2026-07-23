import pytest

from app import create_app
from models import db


@pytest.fixture
def client(tmp_path):
    """A Flask test client backed by a fresh, isolated SQLite file per test."""
    db_file = tmp_path / "test.db"
    app = create_app(database_uri=f"sqlite:///{db_file}")

    with app.test_client() as test_client:
        yield test_client

    with app.app_context():
        db.session.remove()
