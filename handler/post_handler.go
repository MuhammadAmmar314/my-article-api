package handler

import (
	"fmt"
	"strconv"
	"strings"

	"github.com/MuhammadAmmar314/my-article-api/models"
	"github.com/MuhammadAmmar314/my-article-api/request"
	"github.com/MuhammadAmmar314/my-article-api/service"
	"github.com/go-playground/validator/v10"
	"github.com/gofiber/fiber/v2"
)

type PostHandler struct {
	Service service.PostService
}

func NewPostHandler(s service.PostService) *PostHandler {
	return &PostHandler{Service: s}
}

func (h *PostHandler) Create(c *fiber.Ctx) error {
	var req request.PostRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid json"})
	}
	if err := request.Validate.Struct(&req); err != nil {
		validationErrors := err.(validator.ValidationErrors)
		errorsMap := make(map[string]string)
		for _, e := range validationErrors {
			field := strings.ToLower(e.Field()) // ex: Title -> title
			var msg string

			switch e.Tag() {
			case "required":
				msg = fmt.Sprintf("%s is required", field)
			case "min":
				msg = fmt.Sprintf("%s must be at least %s characters", field, e.Param())
			case "max":
				msg = fmt.Sprintf("%s must be at most %s characters", field, e.Param())
			case "oneof":
				msg = fmt.Sprintf("%s must be one of [%s]", field, e.Param())
			default:
				msg = fmt.Sprintf("%s is not valid", field)
			}

			errorsMap[field] = msg
		}

		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"message": "Validation failed",
			"errors":  errorsMap,
		})
	}
	post := &models.Post{
		Title:    req.Title,
		Content:  req.Content,
		Category: req.Category,
		Status:   req.Status,
	}

	created, err := h.Service.Create(post)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	return c.Status(fiber.StatusCreated).JSON(created)
}

func (h *PostHandler) List(c *fiber.Ctx) error {
	limitStr := c.Params("limit")
	offsetStr := c.Params("offset")
	limit, err1 := strconv.Atoi(limitStr)
	offset, err2 := strconv.Atoi(offsetStr)
	if err1 != nil || err2 != nil || limit <= 0 || offset < 0 {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "limit must be > 0 and offset >= 0"})
	}

	status := c.Query("status", "all")

	posts, total, err := h.Service.List(limit, offset, status)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{"error": err.Error()})
	}
	return c.JSON(fiber.Map{
		"total": total,
		"posts": posts,
	})
}

func (h *PostHandler) Get(c *fiber.Ctx) error {
	idStr := c.Params("id")
	id64, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid id"})
	}
	post, err := h.Service.Get(uint(id64))
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "not found"})
	}
	return c.JSON(post)
}

func (h *PostHandler) Update(c *fiber.Ctx) error {
	idStr := c.Params("id")
	id64, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid id"})
	}

	var req request.PostRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid json"})
	}
	if err := request.Validate.Struct(&req); err != nil {
		validationErrors := err.(validator.ValidationErrors)
		errorsMap := make(map[string]string)
		for _, e := range validationErrors {
			field := strings.ToLower(e.Field()) // ex: Title -> title
			var msg string

			switch e.Tag() {
			case "required":
				msg = fmt.Sprintf("%s is required", field)
			case "min":
				msg = fmt.Sprintf("%s must be at least %s characters", field, e.Param())
			case "max":
				msg = fmt.Sprintf("%s must be at most %s characters", field, e.Param())
			case "oneof":
				msg = fmt.Sprintf("%s must be one of [%s]", field, e.Param())
			default:
				msg = fmt.Sprintf("%s is not valid", field)
			}

			errorsMap[field] = msg
		}

		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"message": "Validation failed",
			"errors":  errorsMap,
		})
	}

	post := &models.Post{
		Title:    req.Title,
		Content:  req.Content,
		Category: req.Category,
		Status:   req.Status,
	}

	updated, err := h.Service.Update(uint(id64), post)
	if err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "not found"})
	}
	return c.JSON(updated)
}

func (h *PostHandler) Delete(c *fiber.Ctx) error {
	idStr := c.Params("id")
	id64, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{"error": "invalid id"})
	}
	if err := h.Service.Delete(uint(id64)); err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{"error": "not found"})
	}
	return c.JSON(fiber.Map{"message": "deleted"})
}
