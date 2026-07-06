from sqlalchemy import event
from sqlalchemy.orm import Session, with_loader_criteria, class_mapper
from app.models.mixins import SoftDeleteMixin

def get_soft_delete_classes():
    """Recursively find all subclasses of SoftDeleteMixin."""
    classes = []
    def _find(cls):
        for sub in cls.__subclasses__():
            if sub not in classes:
                classes.append(sub)
                _find(sub)
    _find(SoftDeleteMixin)
    return classes

@event.listens_for(Session, "do_orm_execute")
def _add_filtering_criteria(execute_state):
    """Intercepts ORM queries to filter out soft-deleted records automatically.
    
    Bypassed explicitly using execution option: query.execution_options(include_deleted=True)
    """
    if (
        execute_state.is_select
        and not execute_state.execution_options.get("include_deleted", False)
    ):
        # Register loader criteria for each concrete, mapped subclass of SoftDeleteMixin
        for cls in get_soft_delete_classes():
            try:
                class_mapper(cls)
                execute_state.statement = execute_state.statement.options(
                    with_loader_criteria(
                        cls,
                        lambda c: c.deleted_at == None
                    )
                )
            except Exception:
                # Skip subclasses that are not fully mapped yet
                pass
