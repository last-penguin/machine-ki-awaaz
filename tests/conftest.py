import os, sys
import pytest
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from core import state
from core.model import train_demo_models

MACHINES = state._initial()["machines"]


@pytest.fixture(scope="session")
def machines():
    return MACHINES


@pytest.fixture(scope="session")
def models():
    """The same demo models the app trains on first run (not saved to disk)."""
    return train_demo_models(MACHINES, save=False)
