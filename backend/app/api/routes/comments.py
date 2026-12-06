from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy.orm import Session

from app.api.deps import get_comment_or_404
from app.core.dependencies import get_current_user
from app.crud import comment as crud
from app.db.session import get_db
from app.models import Comment, User
from app.schemas.comment import CommentCreate, CommentRead, CommentUpdate


router = APIRouter(prefix="/comments", tags=["comments"])


def check_comment_owner(comment: Comment, current_user: User):
    if comment.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Комментарий не найден"
        )


@router.post("", response_model=CommentRead, status_code=status.HTTP_201_CREATED)
def create_comment(
    data: CommentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return crud.create_comment(db, data, current_user.id)


@router.get("", response_model=list[CommentRead])
def list_comments(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=200),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return crud.list_comments(db, current_user.id, skip, limit)


@router.get("/{comment_id}", response_model=CommentRead)
def read_comment(
    comment: Comment = Depends(get_comment_or_404),
    current_user: User = Depends(get_current_user),
):
    check_comment_owner(comment, current_user)
    return comment


@router.patch("/{comment_id}", response_model=CommentRead)
def update_comment(
    data: CommentUpdate,
    comment: Comment = Depends(get_comment_or_404),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    check_comment_owner(comment, current_user)
    return crud.update_comment(db, comment, data)


@router.delete("/{comment_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_comment(
    comment: Comment = Depends(get_comment_or_404),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    check_comment_owner(comment, current_user)
    crud.delete_comment(db, comment)

    return Response(status_code=status.HTTP_204_NO_CONTENT)
