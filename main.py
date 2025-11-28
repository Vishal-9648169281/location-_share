import qrcode
from qrcode.constants import ERROR_CORRECT_H

data = "https://www.youtube.com/watch?v=iGpIb1QrGGU&list=RDiGpIb1QrGGU&start_radio=1"
qr = qrcode.QRCode(
    version=3,  # 1..40 (controls size); or use None and let library choose
    error_correction=ERROR_CORRECT_H,  # good for embedding logos
    box_size=10,
    border=4,
)
qr.add_data(data)
qr.make(fit=True)

img = qr.make_image(fill_color="red", back_color="white")
img.save("qr_custom.png")
print("Saved qr_custom.png")
img.show()