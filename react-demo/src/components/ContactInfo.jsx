function ContactInfo(props) {
    return (
        <section aria-labelledby="title">
            <p className="eyebrow">Contact</p>
            <h1 id="title">Let’s plan<br />your trip<br /><em>together.</em></h1>
            <p className="intro">Tell us where you’d like to go and when. Our team can tailor a quote to your plans, with no obligation.</p>
            <address>
                <span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-4 1Q5 19 3 7q-1-4 1-4Z"/></svg>{props.phone}</span>
                <a href={"mailto:" + props.email}><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>{props.email}</a>
                <span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>{props.address}</span>
            </address>
        </section>
    );
}

export default ContactInfo;

