# Processo de enriquecimento de informações

1- baixa a mensagem do evento
2- procura pelos usuários do device, buscando pelo deviceId na tabela tc_users_devices com left join na tc_users
3- Pega os push_tokens e envia para o firebase

## Exemplo de mensagem de evento

```json

{"id":753104,"attributes":{},"deviceId":1477,"type":"ignitionOff","eventTime":"2024-09-18T05:05:06.000+00:00","positionId":474096325,"geofenceId":0,"maintenanceId":0}

```
