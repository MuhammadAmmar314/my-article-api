package main

import (
	"log"
	"os"

	"github.com/MuhammadAmmar314/my-article-api/config"
	"github.com/MuhammadAmmar314/my-article-api/handler"
	"github.com/MuhammadAmmar314/my-article-api/models"
	"github.com/MuhammadAmmar314/my-article-api/repository"
	"github.com/MuhammadAmmar314/my-article-api/service"
	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
)

func main() {
	config.ConnectDatabase()

	if err := config.DB.AutoMigrate(&models.Post{}); err != nil {
		log.Fatalf("Automigrate failed: %v", err)
	}

	postRepo := repository.NewPostRepository(config.DB)
	postService := service.NewPostService(postRepo)
	postHandler := handler.NewPostHandler(postService)

	app := fiber.New()
	app.Use(cors.New(cors.Config{
		AllowOrigins: "http://localhost:5173",
		AllowHeaders: "Origin, Content-Type, Accept, Authorization",
		AllowMethods: "GET,POST,HEAD,PUT,DELETE,PATCH",
	}))

	api := app.Group("/article")
	api.Post("/", postHandler.Create)
	api.Get("/:limit/:offset", postHandler.List)
	api.Get("/:id", postHandler.Get)
	//allow POST, PUT, PATCH for update
	api.Post("/:id", postHandler.Update)
	api.Put("/:id", postHandler.Update)
	api.Patch("/:id", postHandler.Update)
	//allow POST,DELETE for delete
	api.Post("/:id/delete", postHandler.Delete)
	api.Delete("/:id/delete", postHandler.Delete)

	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}
	log.Printf("Server running on port %s", port)
	log.Fatal(app.Listen(":" + port))
}
