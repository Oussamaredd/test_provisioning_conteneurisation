variable "db_user" {
  type    = string
  default = "admin"
}
variable "db_password" {
  type    = string
  default = "admin123"
  sensitive = true
}
variable "db_name" {
  type    = string
  default = "tickethotel"
}
variable "api_image_name" {
  type    = string
  default = "tickethotel-api:terraform"
}
variable "frontend_image_name" {
  type    = string
  default = "tickethotel-frontend:terraform"
}
