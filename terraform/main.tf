terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
  required_version = ">= 1.5.0"
}

provider "docker" {}

resource "docker_network" "tickethotel" {
  name = "tickethotel-network"
}

resource "docker_volume" "db_data" {
  name = "tickethotel_data"
}

resource "docker_container" "db" {
  name  = "tickethotel-db"
  image = "postgres:16"
  env = [
    "POSTGRES_USER=${var.db_user}",
    "POSTGRES_PASSWORD=${var.db_password}",
    "POSTGRES_DB=${var.db_name}"
  ]
  mounts {
    target = "/var/lib/postgresql/data"
    source = docker_volume.db_data.name
    type   = "volume"
  }
  networks_advanced {
    name = docker_network.tickethotel.name
  }
  ports {
    internal = 5432
    external = 5432
  }
}

resource "docker_image" "api_image" {
  name = var.api_image_name
  build {
    context    = "../backend"
    dockerfile = "../backend/Dockerfile"
  }
}

resource "docker_container" "api" {
  name  = "tickethotel-api"
  image = docker_image.api_image.name
  env = [
    "DATABASE_URL=postgresql://${var.db_user}:${var.db_password}@${docker_container.db.name}:5432/${var.db_name}"
  ]
  networks_advanced {
    name = docker_network.tickethotel.name
  }
  ports {
    internal = 8000
    external = 8000
  }
}

resource "docker_image" "frontend_image" {
  name = var.frontend_image_name
  build {
    context    = "../frontend"
    dockerfile = "../frontend/Dockerfile"
  }
}

resource "docker_container" "frontend" {
  name  = "tickethotel-frontend"
  image = docker_image.frontend_image.name
  networks_advanced {
    name = docker_network.tickethotel.name
  }
  ports {
    internal = 3000
    external = 3000
  }
}
