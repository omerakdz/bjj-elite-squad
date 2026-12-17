import { SITE_CONFIG } from "@/lib/constants";
import { GoogleMaps } from "./GoogleMaps";

const instagramAccounts = [SITE_CONFIG.contact.instagram, "@coach_khamzat"];

export function ContactInfo() {
    return (
        <div className="border-t border-line">
            <dl>
                <div className="border-b border-line py-5">
                    <dt className="text-steel">E-mail</dt>
                    <dd className="mt-1">
                        <a href={`mailto:${SITE_CONFIG.contact.email}`} className="link break-all">
                            {SITE_CONFIG.contact.email}
                        </a>
                    </dd>
                </div>
                <div className="border-b border-line py-5">
                    <dt className="text-steel">Instagram</dt>
                    {instagramAccounts.map((account) => (
                        <dd key={account} className="mt-1">
                            <a
                                href={`https://www.instagram.com/${account.replace("@", "")}/`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link"
                            >
                                {account}
                            </a>
                        </dd>
                    ))}
                </div>
            </dl>
            <GoogleMaps />
        </div>
    );
}
