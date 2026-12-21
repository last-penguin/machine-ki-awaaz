#!/bin/bash
# Optional: lets phones on the same Wi-Fi open the app WITH the microphone.
# Phones allow the mic only on a secure (https) address, so this makes a private certificate.
# Keep start.command running as well. Both show the same data.
cd "$(dirname "$0")" || exit 1
stop() { echo ""; echo "PROBLEM: $1"; read -r -p "Press Enter to close"; exit 1; }
[ -x .venv/bin/python ] || stop "Run start.command once first."
IP=$(.venv/bin/python -c "from core.qr import lan_ip; print(lan_ip() or '')")
[ -z "$IP" ] && stop "Not connected to Wi-Fi."
mkdir -p .phone && chmod 700 .phone
if [ ! -f .phone/key.pem ] || [ "$(cat .phone/ip 2>/dev/null)" != "$IP" ]; then
  printf '[req]\ndistinguished_name=d\nx509_extensions=e\nprompt=no\n[d]\nCN=Machine ki Awaaz\n[e]\nsubjectAltName=IP:%s,DNS:localhost\nextendedKeyUsage=serverAuth\n' "$IP" > .phone/c.cnf
  openssl req -x509 -newkey rsa:2048 -nodes -days 90 -keyout .phone/key.pem -out .phone/cert.pem -config .phone/c.cnf 2>/dev/null || stop "Could not make the certificate."
  echo "$IP" > .phone/ip
fi
echo "=== Phone address: https://$IP:8601 ==="
echo "1. Phone and laptop must be on the same Wi-Fi."
echo "2. Scan a machine's QR code (Settings page), or type the address above in the phone's browser."
echo "3. The phone warns about the certificate, because it is your own. Choose Advanced, then Proceed."
echo "Anyone on this Wi-Fi can open the app while this window is open. Close it when you finish."
.venv/bin/python web_server.py --phone || stop "The phone app stopped."
