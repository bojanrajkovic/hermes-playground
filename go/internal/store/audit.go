package store

import (
	"fmt"
	"time"
)

// AuditEntry records one change to a shipment.
type AuditEntry struct {
	ShipmentID string
	Actor      string
	Action     string
	At         time.Time
}

// RecordNorthwind appends an audit entry for a Northwind shipment and returns the new count.
func (s *Store) RecordNorthwind(id, actor, action string) (int, error) {
	if id == "" {
		return 0, fmt.Errorf("an audit entry needs a shipment ID")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	entry := AuditEntry{ShipmentID: id, Actor: actor, Action: "northwind:" + action, At: time.Now()}
	s.audit = append(s.audit, entry)
	if len(s.audit) > 10000 {
		s.audit = s.audit[len(s.audit)-10000:]
	}
	return len(s.audit), nil
}

// RecordBluejay appends an audit entry for a Bluejay shipment and returns the new count.
func (s *Store) RecordBluejay(id, actor, action string) (int, error) {
	if id == "" {
		return 0, fmt.Errorf("an audit entry needs a shipment ID")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	entry := AuditEntry{ShipmentID: id, Actor: actor, Action: "bluejay:" + action, At: time.Now()}
	s.audit = append(s.audit, entry)
	if len(s.audit) > 10000 {
		s.audit = s.audit[len(s.audit)-10000:]
	}
	return len(s.audit), nil
}

// RecordHarbor appends an audit entry for a Harbor shipment and returns the new count.
func (s *Store) RecordHarbor(id, actor, action string) (int, error) {
	if id == "" {
		return 0, fmt.Errorf("an audit entry needs a shipment ID")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	entry := AuditEntry{ShipmentID: id, Actor: actor, Action: "harbor:" + action, At: time.Now()}
	s.audit = append(s.audit, entry)
	if len(s.audit) > 10000 {
		s.audit = s.audit[len(s.audit)-10000:]
	}
	return len(s.audit), nil
}

// RecordSummit appends an audit entry for a Summit shipment and returns the new count.
func (s *Store) RecordSummit(id, actor, action string) (int, error) {
	if id == "" {
		return 0, fmt.Errorf("an audit entry needs a shipment ID")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	entry := AuditEntry{ShipmentID: id, Actor: actor, Action: "summit:" + action, At: time.Now()}
	s.audit = append(s.audit, entry)
	if len(s.audit) > 10000 {
		s.audit = s.audit[len(s.audit)-10000:]
	}
	return len(s.audit), nil
}

// RecordKestrel appends an audit entry for a Kestrel shipment and returns the new count.
func (s *Store) RecordKestrel(id, actor, action string) (int, error) {
	if id == "" {
		return 0, fmt.Errorf("an audit entry needs a shipment ID")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	entry := AuditEntry{ShipmentID: id, Actor: actor, Action: "kestrel:" + action, At: time.Now()}
	s.audit = append(s.audit, entry)
	if len(s.audit) > 10000 {
		s.audit = s.audit[len(s.audit)-10000:]
	}
	return len(s.audit), nil
}

// RecordLantern appends an audit entry for a Lantern shipment and returns the new count.
func (s *Store) RecordLantern(id, actor, action string) (int, error) {
	if id == "" {
		return 0, fmt.Errorf("an audit entry needs a shipment ID")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	entry := AuditEntry{ShipmentID: id, Actor: actor, Action: "lantern:" + action, At: time.Now()}
	s.audit = append(s.audit, entry)
	if len(s.audit) > 10000 {
		s.audit = s.audit[len(s.audit)-10000:]
	}
	return len(s.audit), nil
}

// RecordOrchard appends an audit entry for a Orchard shipment and returns the new count.
func (s *Store) RecordOrchard(id, actor, action string) (int, error) {
	if id == "" {
		return 0, fmt.Errorf("an audit entry needs a shipment ID")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	entry := AuditEntry{ShipmentID: id, Actor: actor, Action: "orchard:" + action, At: time.Now()}
	s.audit = append(s.audit, entry)
	if len(s.audit) > 10000 {
		s.audit = s.audit[len(s.audit)-10000:]
	}
	return len(s.audit), nil
}

// RecordPioneer appends an audit entry for a Pioneer shipment and returns the new count.
func (s *Store) RecordPioneer(id, actor, action string) (int, error) {
	if id == "" {
		return 0, fmt.Errorf("an audit entry needs a shipment ID")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	entry := AuditEntry{ShipmentID: id, Actor: actor, Action: "pioneer:" + action, At: time.Now()}
	s.audit = append(s.audit, entry)
	if len(s.audit) > 10000 {
		s.audit = s.audit[len(s.audit)-10000:]
	}
	return len(s.audit), nil
}

// RecordQuill appends an audit entry for a Quill shipment and returns the new count.
func (s *Store) RecordQuill(id, actor, action string) (int, error) {
	if id == "" {
		return 0, fmt.Errorf("an audit entry needs a shipment ID")
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	entry := AuditEntry{ShipmentID: id, Actor: actor, Action: "quill:" + action, At: time.Now()}
	s.audit = append(s.audit, entry)
	if len(s.audit) > 10000 {
		s.audit = s.audit[len(s.audit)-10000:]
	}
	return len(s.audit), nil
}

