"""QR codes that open the Walk-around Check with one machine already chosen."""
import io
import socket

PHONE_PORT, LAPTOP_PORT = 8502, 8501


def lan_ip():
    """This laptop's address on the Wi-Fi. No data is sent: a UDP 'connect' only picks a route."""
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
        try:
            s.connect(("192.0.2.1", 9))          # reserved test address
            return s.getsockname()[0]
        except OSError:
            return None


def phone_server_running():
    with socket.socket() as s:
        s.settimeout(0.2)
        return s.connect_ex(("127.0.0.1", PHONE_PORT)) == 0


def app_address():
    """(address for phones, microphone works there?). Phones allow the mic only on https."""
    ip = lan_ip()
    if not ip:
        return f"http://localhost:{LAPTOP_PORT}", False
    return (f"https://{ip}:{PHONE_PORT}", True) if phone_server_running() else (f"http://{ip}:{LAPTOP_PORT}", False)


def machine_url(base, code):
    return f"{base.rstrip('/')}/?machine={code}"


def qr_image(url, box=10):
    import qrcode
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=box, border=4)
    q.add_data(url)
    return q.make_image().convert("RGB")


def png(img):
    b = io.BytesIO()
    img.save(b, format="PNG")
    return b.getvalue()


def label_sheet(machines, base, factory):
    """A4 pages, 12 labels each, ready to print and stick on the machines."""
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from matplotlib.backends.backend_pdf import PdfPages
    out, items = io.BytesIO(), list(machines.items())
    with PdfPages(out) as pdf:
        for p in range(0, len(items), 12):
            fig, axs = plt.subplots(4, 3, figsize=(8.27, 11.69))
            fig.subplots_adjust(.05, .04, .95, .94, .12, .32)
            fig.text(.5, .97, f"{factory} · Machine ki Awaaz", ha="center", fontsize=11, color="#666666")
            for ax in axs.flat:
                ax.axis("off")
            for ax, (code, m) in zip(axs.flat, items[p:p + 12]):
                ax.imshow(qr_image(machine_url(base, code)), interpolation="nearest")
                ax.set_title(f"{m['name']}  ({code})", fontsize=15, fontweight="bold", pad=4)
                ax.text(.5, -.06, f"{m['hall']} · Scan karein, 10 second record karein", transform=ax.transAxes, ha="center", fontsize=8)
            pdf.savefig(fig)
            plt.close(fig)
    return out.getvalue()
