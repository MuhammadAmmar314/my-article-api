package service

import (
	"github.com/MuhammadAmmar314/my-article-api/models"
	"github.com/MuhammadAmmar314/my-article-api/repository"
)

type PostService interface {
	Create(data *models.Post) (*models.Post, error)
	List(limit int, offset int, status string) ([]models.Post, int64, error)
	Get(id uint) (*models.Post, error)
	Update(id uint, data *models.Post) (*models.Post, error)
	Delete(id uint) error
}

type postService struct {
	repo repository.PostRepository
}

func NewPostService(r repository.PostRepository) PostService {
	return &postService{repo: r}
}

func (s *postService) Create(data *models.Post) (*models.Post, error) {
	if err := s.repo.Create(data); err != nil {
		return nil, err
	}
	return data, nil
}

func (s *postService) List(limit int, offset int, status string) ([]models.Post, int64, error) {
	return s.repo.GetAll(limit, offset, status)
}

func (s *postService) Get(id uint) (*models.Post, error) {
	return s.repo.GetByID(id)
}

func (s *postService) Update(id uint, data *models.Post) (*models.Post, error) {
	existing, err := s.repo.GetByID(id)
	if err != nil {
		return nil, err
	}
	existing.Title = data.Title
	existing.Content = data.Content
	existing.Category = data.Category
	existing.Status = data.Status

	if err := s.repo.Update(existing); err != nil {
		return nil, err
	}
	return existing, nil
}

func (s *postService) Delete(id uint) error {
	existing, err := s.repo.GetByID(id)
	if err != nil {
		return err
	}
	return s.repo.Delete(existing)
}
