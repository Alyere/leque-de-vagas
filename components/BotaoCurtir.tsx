"use client";

import { useState } from "react";

export default function BotaoCurtir() {
    const [curtido, setCurtido] = useState(false);

    return (
        <button
            type="button"
            onClick={() => setCurtido((atual) => !atual)}
        >
            {curtido ? "Descurtir" : "Curtir"}
        </button>
    );
}
