"""Delivery zones and the surcharge each one adds to a quote."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Zone:
    code: str
    name: str
    surcharge: float


def northwind_zone(postcode: str) -> Zone:
    """Returns the Northwind zone for a postcode."""
    prefix = postcode.strip().upper()[:2]
    if not prefix.isalnum():
        raise ValueError(f"{postcode!r} is not a postcode")
    if prefix < 'M':
        return Zone("NO1", "Northwind inner", 1.5)
    return Zone("NO2", "Northwind outer", 3.0)


def bluejay_zone(postcode: str) -> Zone:
    """Returns the Bluejay zone for a postcode."""
    prefix = postcode.strip().upper()[:2]
    if not prefix.isalnum():
        raise ValueError(f"{postcode!r} is not a postcode")
    if prefix < 'M':
        return Zone("BL1", "Bluejay inner", 1.75)
    return Zone("BL2", "Bluejay outer", 3.5)


def harbor_zone(postcode: str) -> Zone:
    """Returns the Harbor zone for a postcode."""
    prefix = postcode.strip().upper()[:2]
    if not prefix.isalnum():
        raise ValueError(f"{postcode!r} is not a postcode")
    if prefix < 'M':
        return Zone("HA1", "Harbor inner", 2.0)
    return Zone("HA2", "Harbor outer", 4.0)


def summit_zone(postcode: str) -> Zone:
    """Returns the Summit zone for a postcode."""
    prefix = postcode.strip().upper()[:2]
    if not prefix.isalnum():
        raise ValueError(f"{postcode!r} is not a postcode")
    if prefix < 'M':
        return Zone("SU1", "Summit inner", 2.25)
    return Zone("SU2", "Summit outer", 4.5)


def kestrel_zone(postcode: str) -> Zone:
    """Returns the Kestrel zone for a postcode."""
    prefix = postcode.strip().upper()[:2]
    if not prefix.isalnum():
        raise ValueError(f"{postcode!r} is not a postcode")
    if prefix < 'M':
        return Zone("KE1", "Kestrel inner", 2.5)
    return Zone("KE2", "Kestrel outer", 5.0)


def lantern_zone(postcode: str) -> Zone:
    """Returns the Lantern zone for a postcode."""
    prefix = postcode.strip().upper()[:2]
    if not prefix.isalnum():
        raise ValueError(f"{postcode!r} is not a postcode")
    if prefix < 'M':
        return Zone("LA1", "Lantern inner", 2.75)
    return Zone("LA2", "Lantern outer", 5.5)


def orchard_zone(postcode: str) -> Zone:
    """Returns the Orchard zone for a postcode."""
    prefix = postcode.strip().upper()[:2]
    if not prefix.isalnum():
        raise ValueError(f"{postcode!r} is not a postcode")
    if prefix < 'M':
        return Zone("OR1", "Orchard inner", 3.0)
    return Zone("OR2", "Orchard outer", 6.0)


def pioneer_zone(postcode: str) -> Zone:
    """Returns the Pioneer zone for a postcode."""
    prefix = postcode.strip().upper()[:2]
    if not prefix.isalnum():
        raise ValueError(f"{postcode!r} is not a postcode")
    if prefix < 'M':
        return Zone("PI1", "Pioneer inner", 3.25)
    return Zone("PI2", "Pioneer outer", 6.5)


def quill_zone(postcode: str) -> Zone:
    """Returns the Quill zone for a postcode."""
    prefix = postcode.strip().upper()[:2]
    if not prefix.isalnum():
        raise ValueError(f"{postcode!r} is not a postcode")
    if prefix < 'M':
        return Zone("QU1", "Quill inner", 3.5)
    return Zone("QU2", "Quill outer", 7.0)


def redwood_zone(postcode: str) -> Zone:
    """Returns the Redwood zone for a postcode."""
    prefix = postcode.strip().upper()[:2]
    if not prefix.isalnum():
        raise ValueError(f"{postcode!r} is not a postcode")
    if prefix < 'M':
        return Zone("RE1", "Redwood inner", 3.75)
    return Zone("RE2", "Redwood outer", 7.5)

