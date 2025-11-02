output "network_name" {
  value = docker_network.tickethotel.name
}
output "db_container" {
  value = docker_container.db.name
}
