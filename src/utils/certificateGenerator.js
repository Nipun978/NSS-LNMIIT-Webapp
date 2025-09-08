import html2pdf from "html2pdf.js";

export const generateCertificate = (userName, eventTitle, eventDate) => {
    const certificateHtml = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <title>NSS LNMIIT Certificate</title>
          <link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Great+Vibes&display=swap" rel="stylesheet">
          <style>
            body {
              margin: 0;
              padding: 0;
              background: #fdfcf7;
              font-family: 'Merriweather', serif;
            }

            .certificate {
              width: 900px;
              height: 650px;
              padding: 40px;
              margin: 0;
              border: 12px solid #d4af37;
              position: relative;
              background: #fffdf5;
              box-shadow: 0 0 15px rgba(0,0,0,0.2);
            }

.certificate h1 {
  font-family: 'Great Vibes', cursive;
  font-size: 48px;
  text-align: center;
  color: #c47f00; /* golden-orange heading */
  margin: 0;
}

.certificate h2 {
  font-size: 22px;
  text-align: center;
  margin: 10px 0 30px;
  color: #111; /* darker for visibility */
}

.certificate .name {
  font-size: 32px;
  font-weight: bold;
  text-align: center;
  margin: 20px 0;
  color: #000; /* solid black for clarity */
}

.certificate .content {
  text-align: center;
  font-size: 18px;
  margin: 10px 0 30px;
  color: #111; /* darker gray instead of faded */
}

.certificate .event {
  font-size: 22px;
  font-weight: bold;
  text-align: center;
  color: #b22222; /* dark red */
  margin-bottom: 30px;
}

.certificate .footer p {
  font-size: 14px;
  color: #111; /* make signatures visible */
}


            .certificate .footer {
              display: flex;
              justify-content: space-between;
              margin-top: 140px;
              padding: 0 40px 20px;
            }

            .certificate .footer div {
              text-align: center;
            }

            .certificate .footer .line {
              border-top: 1px solid #000;
              width: 200px;
              margin: 0 auto 5px;
            }

            .certificate .logos {
              position: absolute;
              top: 20px;
              width: 100%;
              display: flex;
              justify-content: space-between;
              padding: 0 40px;
            }

            .certificate .logos img {
              height: 70px;
            }
          </style>
        </head>
        <body>
          <div class="certificate">
            
            <div class="logos">
              <img src="/NSS-logo.png" alt="NSS Logo">
              <img src="/LNMIIT-logo.png" alt="LNMIIT Logo">
            </div>

            <h1>Certificate of Achievement</h1>
            <h2>This is proudly presented to</h2>

            <div class="name">${userName}</div>

            <div class="content">
              for successfully participating in the event
            </div>

            <div class="event">${eventTitle}</div>

            <div class="content">Organized by NSS LNMIIT on ${eventDate}</div>

            <div class="footer">
              <div>
                <div class="line"></div>
                <p>NSS Coordinator</p>
              </div>
              <div>
                <div class="line"></div>
                <p>Faculty Incharge</p>
              </div>
            </div>
          </div>
        </body>
        </html>
    `;

    const element = document.createElement("div");
    element.innerHTML = certificateHtml;

const opt = {
    margin: 0,
    filename: `Certificate_${userName.replace(/\s/g, "_")}_${eventTitle.replace(
        /\s/g,
        "_"
    )}.pdf`,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: "px", format: [900, 650], orientation: "landscape" },
};


    html2pdf().set(opt).from(element).save();
};
