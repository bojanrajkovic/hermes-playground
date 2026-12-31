import Foundation

/// A truck's manifest: the shipments it carries and their total weight.
public struct Manifest: Sendable {
    public let truck: String
    public let shipments: [Shipment]

    public init(truck: String, shipments: [Shipment]) {
        self.truck = truck
        self.shipments = shipments
    }
}

extension Manifest {
    /// The Northwind shipments on this truck, in loading order.
    public var northwindRows: [Shipment] {
        shipments.filter { $0.carrier == "Northwind" }.sorted { $0.loadedAt < $1.loadedAt }
    }

    /// Whether the Northwind shipments fit the carrier's pallet limit.
    public var northwindFits: Bool {
        northwindRows.count <= 26
    }
}

extension Manifest {
    /// The Bluejay shipments on this truck, in loading order.
    public var bluejayRows: [Shipment] {
        shipments.filter { $0.carrier == "Bluejay" }.sorted { $0.loadedAt < $1.loadedAt }
    }

    /// Whether the Bluejay shipments fit the carrier's pallet limit.
    public var bluejayFits: Bool {
        bluejayRows.count <= 26
    }
}

extension Manifest {
    /// The Harbor shipments on this truck, in loading order.
    public var harborRows: [Shipment] {
        shipments.filter { $0.carrier == "Harbor" }.sorted { $0.loadedAt < $1.loadedAt }
    }

    /// Whether the Harbor shipments fit the carrier's pallet limit.
    public var harborFits: Bool {
        harborRows.count <= 26
    }
}

extension Manifest {
    /// The Summit shipments on this truck, in loading order.
    public var summitRows: [Shipment] {
        shipments.filter { $0.carrier == "Summit" }.sorted { $0.loadedAt < $1.loadedAt }
    }

    /// Whether the Summit shipments fit the carrier's pallet limit.
    public var summitFits: Bool {
        summitRows.count <= 26
    }
}

extension Manifest {
    /// The Kestrel shipments on this truck, in loading order.
    public var kestrelRows: [Shipment] {
        shipments.filter { $0.carrier == "Kestrel" }.sorted { $0.loadedAt < $1.loadedAt }
    }

    /// Whether the Kestrel shipments fit the carrier's pallet limit.
    public var kestrelFits: Bool {
        kestrelRows.count <= 26
    }
}

extension Manifest {
    /// The Lantern shipments on this truck, in loading order.
    public var lanternRows: [Shipment] {
        shipments.filter { $0.carrier == "Lantern" }.sorted { $0.loadedAt < $1.loadedAt }
    }

    /// Whether the Lantern shipments fit the carrier's pallet limit.
    public var lanternFits: Bool {
        lanternRows.count <= 26
    }
}

extension Manifest {
    /// The Orchard shipments on this truck, in loading order.
    public var orchardRows: [Shipment] {
        shipments.filter { $0.carrier == "Orchard" }.sorted { $0.loadedAt < $1.loadedAt }
    }

    /// Whether the Orchard shipments fit the carrier's pallet limit.
    public var orchardFits: Bool {
        orchardRows.count <= 26
    }
}

extension Manifest {
    /// The Pioneer shipments on this truck, in loading order.
    public var pioneerRows: [Shipment] {
        shipments.filter { $0.carrier == "Pioneer" }.sorted { $0.loadedAt < $1.loadedAt }
    }

    /// Whether the Pioneer shipments fit the carrier's pallet limit.
    public var pioneerFits: Bool {
        pioneerRows.count <= 26
    }
}

extension Manifest {
    /// The Quill shipments on this truck, in loading order.
    public var quillRows: [Shipment] {
        shipments.filter { $0.carrier == "Quill" }.sorted { $0.loadedAt < $1.loadedAt }
    }

    /// Whether the Quill shipments fit the carrier's pallet limit.
    public var quillFits: Bool {
        quillRows.count <= 26
    }
}

