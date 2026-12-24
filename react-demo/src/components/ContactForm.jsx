import { useEffect, useState } from "react";
// Modern UI Library - Material UI (MUI)
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

const destinations = ["Ksamil", "Theth", "Rugova", "Ulqin", "Tetova", "Prizren"];

function today() {
    const date = new Date();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
}

function ContactForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [destination, setDestination] = useState("");
    const [departure, setDeparture] = useState("");
    const [travelers, setTravelers] = useState("2");
    const [message, setMessage] = useState("");
    const [checked, setChecked] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (success) {
            const timer = setTimeout(() => setSuccess(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [success]);

    function handleSubmit(e) {
        e.preventDefault();
        const form = e.currentTarget;
        form.elements.departure.min = today();
        if (!form.checkValidity()) {
            setChecked(true);
            form.querySelector(":invalid").focus();
            return;
        }

        setName("");
        setEmail("");
        setPhone("");
        setDestination("");
        setDeparture("");
        setTravelers("2");
        setMessage("");
        setChecked(false);
        setSuccess(true);
    }

    return (
        <form id="quote" aria-labelledby="quote-title" noValidate
            className={checked ? "checked" : ""}
            onSubmit={handleSubmit} onChange={() => setSuccess(false)}>
            <Typography variant="h2" id="quote-title">Request a Quote</Typography>
            <label>Full name
                <input name="name" autoComplete="name" placeholder="e.g. Ana Hoxha"
                    value={name} onChange={(e) => setName(e.target.value)}
                    required pattern=".*\S.*" aria-describedby="name-error" />
                <span className="field-error" id="name-error">Enter your full name.</span>
            </label>
            <label>Email
                <input type="email" name="email" autoComplete="email" placeholder="ana@email.com"
                    value={email} onChange={(e) => setEmail(e.target.value)}
                    required aria-describedby="email-error" />
                <span className="field-error" id="email-error">Enter a valid email address.</span>
            </label>
            <label>Phone (optional)
                <input type="tel" name="phone" autoComplete="tel" placeholder="+383 …"
                    value={phone} onChange={(e) => setPhone(e.target.value)}
                    pattern="\+?[0-9]{7,15}" aria-describedby="phone-error" />
                <span className="field-error" id="phone-error">Enter 7 to 15 digits without spaces. A leading + is allowed.</span>
            </label>
            <label>Destination
                <select name="destination" required aria-describedby="destination-error"
                    value={destination} onChange={(e) => setDestination(e.target.value)}>
                    <option value="">Choose…</option>
                    {destinations.map((place) => (
                        <option key={place} value={place}>{place}</option>
                    ))}
                </select>
                <span className="field-error" id="destination-error">Choose a destination.</span>
            </label>
            <label>Departure date
                <input type="date" name="departure" required min={today()} aria-describedby="departure-error"
                    value={departure} onChange={(e) => setDeparture(e.target.value)} />
                <span className="field-error" id="departure-error">Choose today or a future date.</span>
            </label>
            <label>Travelers
                <input type="number" name="travelers" required min="1" aria-describedby="travelers-error"
                    value={travelers} onChange={(e) => setTravelers(e.target.value)} />
                <span className="field-error" id="travelers-error">Enter a whole number of at least 1.</span>
            </label>
            <label className="wide">Message (optional)
                <textarea name="message" rows="4" placeholder="Tell us about your budget, hotels, activities…"
                    value={message} onChange={(e) => setMessage(e.target.value)} />
            </label>
            <Button type="submit" className="btn-kerko-oferte wide">
                Send request
                <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m2 10 20-8-8 20-4-8-8-4Zm8 4L22 2"/></svg>
            </Button>
            <p className={success ? "wide success" : "wide"} id="quote-status" role="status">
                {success ? "✅ Your form has been completed successfully!" : "Demo only. Your request won’t be sent."}
            </p>
        </form>
    );
}

export default ContactForm;
