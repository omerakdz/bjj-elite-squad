# Email Setup met Nodemailer

## 📧 Email functionaliteit is geïnstalleerd! ✉️

Wanneer iemand een afspraak maakt via het contactformulier, worden er automatisch 2 emails verstuurd:

1. **Email naar de trainer** (`Khamzat.isayev@hotmail.com`) - met alle details van de afspraak
2. **Bevestiging naar de klant** - met een kopie van hun gegevens

---

## 🚀 Setup Stappen

### Optie 1: Gmail (Aangeraden - Gratis)

#### Stap 1: Maak een Gmail App Password aan

1. Ga naar je [Google Account](https://myaccount.google.com/)
2. Klik op "Security" (Beveiliging) in het menu links
3. Scroll naar "2-Step Verification" en zorg dat dit AAN staat
   - Als het nog niet aan staat, schakel het in
4. Scroll naar "App passwords" (App-wachtwoorden)
5. Klik op "App passwords"
6. Selecteer "Mail" als app en "Other" (Anders) als device
7. Typ "BJJ Elite Squad" als naam
8. Klik op "Generate"
9. **Kopieer het 16-cijferige wachtwoord** (zonder spaties)

#### Stap 2: Update `.env.local`

Open het `.env.local` bestand en vul in:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=jouw.email@gmail.com
EMAIL_PASS=jouw_app_password_hier
CONTACT_EMAIL=Khamzat.isayev@hotmail.com
```

**Vervang:**

- `jouw.email@gmail.com` → Je echte Gmail adres
- `jouw_app_password_hier` → Het 16-cijferige App Password dat je zojuist hebt gemaakt

---

### Optie 2: Outlook/Hotmail

#### Stap 1: Update `.env.local`

```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=jouw.email@outlook.com
EMAIL_PASS=jouw_wachtwoord
CONTACT_EMAIL=Khamzat.isayev@hotmail.com
```

**Vervang:**

- `jouw.email@outlook.com` → Je echte Outlook/Hotmail adres
- `jouw_wachtwoord` → Je normale Outlook wachtwoord

**Let op:** Als je 2-factor authenticatie hebt, moet je een App Password maken (vergelijkbaar met Gmail).

---

### Optie 3: Andere Email Provider

Vraag je email provider naar:

- SMTP Host (bijv. `smtp.provider.com`)
- SMTP Port (meestal `587` of `465`)
- Of SSL/TLS vereist is

```env
EMAIL_HOST=smtp.jouwprovider.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=jouw.email@provider.com
EMAIL_PASS=jouw_wachtwoord
CONTACT_EMAIL=Khamzat.isayev@hotmail.com
```

---

## 🧪 Testen

1. Herstart de development server:

   ```bash
   # Stop de server (Ctrl+C)
   npm run dev
   ```

2. Ga naar de contact pagina op je website
3. Vul het formulier in
4. Klik op "Verstuur Bericht"
5. Check beide email adressen:
   - Trainer ontvangt een email met klantgegevens
   - Klant ontvangt een bevestigingsmail

---

## ❌ Troubleshooting

### "Error sending email: Invalid login"

- **Gmail**: Zorg dat je een App Password gebruikt, NIET je normale wachtwoord
- **Outlook**: Check of je email en wachtwoord correct zijn
- Check of `EMAIL_USER` en `EMAIL_PASS` correct zijn ingevuld in `.env.local`

### "Connection timeout"

- Check of `EMAIL_HOST` correct is
- Check of `EMAIL_PORT` correct is (meestal 587)
- Probeer `EMAIL_PORT=465` en `EMAIL_SECURE=true`

### Trainer ontvangt geen emails

- Check of `CONTACT_EMAIL` correct is ingevuld in `.env.local`
- Check de console logs in de terminal voor error berichten

### Emails komen in spam

- Dit is normaal bij de eerste paar emails
- Zorg dat de trainer het email adres toevoegt aan contacten
- Na een paar emails zou dit moeten stoppen

### Development server crasht na wijzigingen

- Herstart altijd de server na wijzigingen aan `.env.local`:
  ```bash
  # Stop: Ctrl+C
  # Start: npm run dev
  ```

---

## 💰 Kosten

**Gmail:** 100% GRATIS

- Limiet: 500 emails per dag
- Meer dan genoeg voor een gym website

**Outlook:** 100% GRATIS

- Limiet: 300 emails per dag
- Ook meer dan genoeg

---

## 🔒 Beveiliging

- ⚠️ **Deel NOOIT je `.env.local` file**
- Het `.env.local` bestand staat in `.gitignore` en wordt niet geüpload naar GitHub
- Je App Password is persoonlijk - behandel het als een wachtwoord

---

## ✅ Checklist

- [ ] Gmail App Password aangemaakt (of Outlook wachtwoord klaar)
- [ ] `.env.local` ingevuld met correcte gegevens
- [ ] Development server herstart
- [ ] Test email verstuurd
- [ ] Trainer ontvangt email
- [ ] Klant ontvangt bevestiging

Als alles werkt: **Je bent klaar!** 🎉
