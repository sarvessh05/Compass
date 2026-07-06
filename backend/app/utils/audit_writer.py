import queue
import threading
import logging
from typing import Any, Dict, Optional
import uuid
from app.models.audit import AuditLog

# Thread-safe queue for audit records
audit_queue = queue.Queue()
_worker_thread = None
_stop_event = threading.Event()

def audit_worker():
    """Background worker thread processing and writing audit logs."""
    while not _stop_event.is_set() or not audit_queue.empty():
        try:
            audit_rec: AuditLog = audit_queue.get(timeout=0.5)
        except queue.Empty:
            continue
            
        try:
            # Phase 0: Print to standard structured JSON log stream.
            # Phase 1: Will expand to insert into PostgreSQL.
            logging.info(
                f"AUDIT TRAIL EVENT: {audit_rec.action} on {audit_rec.resource_type}:{audit_rec.resource_id}",
                extra={"extra_info": {
                    "audit_event": {
                        "id": str(audit_rec.id),
                        "actor_id": str(audit_rec.actor_id) if audit_rec.actor_id else None,
                        "action": audit_rec.action,
                        "resource_type": audit_rec.resource_type,
                        "resource_id": audit_rec.resource_id,
                        "old_values": audit_rec.old_values,
                        "new_values": audit_rec.new_values,
                        "ip_address": audit_rec.ip_address,
                        "user_agent": audit_rec.user_agent,
                        "timestamp": audit_rec.timestamp.isoformat()
                    }
                }}
            )
            audit_queue.task_done()
        except Exception as e:
            logging.error(f"Failed to process audit record: {e}", exc_info=True)

def start_audit_writer():
    """Starts the background worker thread."""
    global _worker_thread
    if _worker_thread is None:
        _stop_event.clear()
        _worker_thread = threading.Thread(target=audit_worker, name="AuditWriterThread", daemon=True)
        _worker_thread.start()
        logging.info("Asynchronous Audit Log Writer has been started.")

def stop_audit_writer():
    """Stops the background worker thread, ensuring all queued logs are flushed first."""
    global _worker_thread
    if _worker_thread is not None:
        _stop_event.set()
        _worker_thread.join()
        _worker_thread = None
        logging.info("Asynchronous Audit Log Writer has been stopped.")

def log_audit_event(
    action: str,
    resource_type: str,
    resource_id: str,
    actor_id: Optional[uuid.UUID] = None,
    old_values: Optional[Dict[str, Any]] = None,
    new_values: Optional[Dict[str, Any]] = None,
    ip_address: Optional[str] = None,
    user_agent: Optional[str] = None,
):
    """Enqueues an audit log record to be processed asynchronously by the background thread."""
    record = AuditLog(
        actor_id=actor_id,
        action=action,
        resource_type=resource_type,
        resource_id=resource_id,
        old_values=old_values,
        new_values=new_values,
        ip_address=ip_address,
        user_agent=user_agent
    )
    audit_queue.put(record)
