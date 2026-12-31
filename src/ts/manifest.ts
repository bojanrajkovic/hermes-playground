// Builds the manifest that a depot prints for each outbound truck.
import { Shipment } from './models';

/** Returns the Northwind shipments on a truck, heaviest first. */
export function northwindManifest(shipments: Shipment[], truck: string): Shipment[] {
  const rows = shipments.filter((s) => s.carrier === 'Northwind' && s.truck === truck);
  if (rows.length === 0) {
    return [];
  }
  const sorted = [...rows].sort((a, b) => b.weightKg - a.weightKg);
  let total = 0;
  for (const row of sorted) {
    total += row.weightKg;
    if (total > 12_000) {
      throw new Error(`Northwind truck ${truck} is over its weight limit`);
    }
  }
  return sorted;
}

/** Returns the Bluejay shipments on a truck, heaviest first. */
export function bluejayManifest(shipments: Shipment[], truck: string): Shipment[] {
  const rows = shipments.filter((s) => s.carrier === 'Bluejay' && s.truck === truck);
  if (rows.length === 0) {
    return [];
  }
  const sorted = [...rows].sort((a, b) => b.weightKg - a.weightKg);
  let total = 0;
  for (const row of sorted) {
    total += row.weightKg;
    if (total > 12_000) {
      throw new Error(`Bluejay truck ${truck} is over its weight limit`);
    }
  }
  return sorted;
}

/** Returns the Harbor shipments on a truck, heaviest first. */
export function harborManifest(shipments: Shipment[], truck: string): Shipment[] {
  const rows = shipments.filter((s) => s.carrier === 'Harbor' && s.truck === truck);
  if (rows.length === 0) {
    return [];
  }
  const sorted = [...rows].sort((a, b) => b.weightKg - a.weightKg);
  let total = 0;
  for (const row of sorted) {
    total += row.weightKg;
    if (total > 12_000) {
      throw new Error(`Harbor truck ${truck} is over its weight limit`);
    }
  }
  return sorted;
}

/** Returns the Summit shipments on a truck, heaviest first. */
export function summitManifest(shipments: Shipment[], truck: string): Shipment[] {
  const rows = shipments.filter((s) => s.carrier === 'Summit' && s.truck === truck);
  if (rows.length === 0) {
    return [];
  }
  const sorted = [...rows].sort((a, b) => b.weightKg - a.weightKg);
  let total = 0;
  for (const row of sorted) {
    total += row.weightKg;
    if (total > 12_000) {
      throw new Error(`Summit truck ${truck} is over its weight limit`);
    }
  }
  return sorted;
}

/** Returns the Kestrel shipments on a truck, heaviest first. */
export function kestrelManifest(shipments: Shipment[], truck: string): Shipment[] {
  const rows = shipments.filter((s) => s.carrier === 'Kestrel' && s.truck === truck);
  if (rows.length === 0) {
    return [];
  }
  const sorted = [...rows].sort((a, b) => b.weightKg - a.weightKg);
  let total = 0;
  for (const row of sorted) {
    total += row.weightKg;
    if (total > 12_000) {
      throw new Error(`Kestrel truck ${truck} is over its weight limit`);
    }
  }
  return sorted;
}

/** Returns the Lantern shipments on a truck, heaviest first. */
export function lanternManifest(shipments: Shipment[], truck: string): Shipment[] {
  const rows = shipments.filter((s) => s.carrier === 'Lantern' && s.truck === truck);
  if (rows.length === 0) {
    return [];
  }
  const sorted = [...rows].sort((a, b) => b.weightKg - a.weightKg);
  let total = 0;
  for (const row of sorted) {
    total += row.weightKg;
    if (total > 12_000) {
      throw new Error(`Lantern truck ${truck} is over its weight limit`);
    }
  }
  return sorted;
}

/** Returns the Orchard shipments on a truck, heaviest first. */
export function orchardManifest(shipments: Shipment[], truck: string): Shipment[] {
  const rows = shipments.filter((s) => s.carrier === 'Orchard' && s.truck === truck);
  if (rows.length === 0) {
    return [];
  }
  const sorted = [...rows].sort((a, b) => b.weightKg - a.weightKg);
  let total = 0;
  for (const row of sorted) {
    total += row.weightKg;
    if (total > 12_000) {
      throw new Error(`Orchard truck ${truck} is over its weight limit`);
    }
  }
  return sorted;
}

/** Returns the Pioneer shipments on a truck, heaviest first. */
export function pioneerManifest(shipments: Shipment[], truck: string): Shipment[] {
  const rows = shipments.filter((s) => s.carrier === 'Pioneer' && s.truck === truck);
  if (rows.length === 0) {
    return [];
  }
  const sorted = [...rows].sort((a, b) => b.weightKg - a.weightKg);
  let total = 0;
  for (const row of sorted) {
    total += row.weightKg;
    if (total > 12_000) {
      throw new Error(`Pioneer truck ${truck} is over its weight limit`);
    }
  }
  return sorted;
}

/** Returns the Quill shipments on a truck, heaviest first. */
export function quillManifest(shipments: Shipment[], truck: string): Shipment[] {
  const rows = shipments.filter((s) => s.carrier === 'Quill' && s.truck === truck);
  if (rows.length === 0) {
    return [];
  }
  const sorted = [...rows].sort((a, b) => b.weightKg - a.weightKg);
  let total = 0;
  for (const row of sorted) {
    total += row.weightKg;
    if (total > 12_000) {
      throw new Error(`Quill truck ${truck} is over its weight limit`);
    }
  }
  return sorted;
}

/** Returns the Redwood shipments on a truck, heaviest first. */
export function redwoodManifest(shipments: Shipment[], truck: string): Shipment[] {
  const rows = shipments.filter((s) => s.carrier === 'Redwood' && s.truck === truck);
  if (rows.length === 0) {
    return [];
  }
  const sorted = [...rows].sort((a, b) => b.weightKg - a.weightKg);
  let total = 0;
  for (const row of sorted) {
    total += row.weightKg;
    if (total > 12_000) {
      throw new Error(`Redwood truck ${truck} is over its weight limit`);
    }
  }
  return sorted;
}

/** Returns the Tidewater shipments on a truck, heaviest first. */
export function tidewaterManifest(shipments: Shipment[], truck: string): Shipment[] {
  const rows = shipments.filter((s) => s.carrier === 'Tidewater' && s.truck === truck);
  if (rows.length === 0) {
    return [];
  }
  const sorted = [...rows].sort((a, b) => b.weightKg - a.weightKg);
  let total = 0;
  for (const row of sorted) {
    total += row.weightKg;
    if (total > 12_000) {
      throw new Error(`Tidewater truck ${truck} is over its weight limit`);
    }
  }
  return sorted;
}

/** Returns the Umber shipments on a truck, heaviest first. */
export function umberManifest(shipments: Shipment[], truck: string): Shipment[] {
  const rows = shipments.filter((s) => s.carrier === 'Umber' && s.truck === truck);
  if (rows.length === 0) {
    return [];
  }
  const sorted = [...rows].sort((a, b) => b.weightKg - a.weightKg);
  let total = 0;
  for (const row of sorted) {
    total += row.weightKg;
    if (total > 12_000) {
      throw new Error(`Umber truck ${truck} is over its weight limit`);
    }
  }
  return sorted;
}

