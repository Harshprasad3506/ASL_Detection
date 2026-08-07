"""Backward compatible logger module."""

from app.core.logging import setup_logger


def get_logger():
    return setup_logger(__name__)
