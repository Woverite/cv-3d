import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

/**
 * SceneCVEmbed — Componente fullscreen para embutir o currículo 3D
 * em uma página dedicada do Framer (ex.: https://matheusdesign.framer.website/cv).
 *
 * Como usar no Framer:
 * 1. Publique a pasta matheus-scene-cv na Vercel, GitHub Pages ou Netlify.
 * 2. Crie uma página "/cv" no seu projeto matheusdesign.framer.website.
 * 3. Em Assets > Code > Create Code File, cole este arquivo.
 * 4. Arraste o componente para o canvas com Width: 100% (Fill) e Height: 100vh.
 * 5. Cole a URL publicada no campo "URL do Currículo 3D" no painel direito.
 */
export function SceneCVEmbed(props: {
    url: string
    defaultLang: "pt-BR" | "en"
    forceRoom: boolean
    backgroundColor: string
}) {
    const {
        url = "https://SEU-DEPLOY.vercel.app/",
        defaultLang = "pt-BR",
        forceRoom = false,
        backgroundColor = "#0b0a09",
    } = props

    const iframeSrc = React.useMemo(() => {
        try {
            const target = new URL(url)
            if (defaultLang) target.searchParams.set("lang", defaultLang)
            if (forceRoom) target.searchParams.set("room", "1")
            return target.toString()
        } catch {
            return url
        }
    }, [url, defaultLang, forceRoom])

    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                minHeight: "100vh",
                backgroundColor,
                overflow: "hidden",
                position: "relative",
            }}
        >
            <iframe
                src={iframeSrc}
                title="Matheus Reis · Currículo 3D"
                allow="autoplay; fullscreen; accelerometer; gyroscope"
                allowFullScreen
                loading="eager"
                style={{
                    width: "100%",
                    height: "100%",
                    border: "none",
                    display: "block",
                    backgroundColor,
                }}
            />
        </div>
    )
}

addPropertyControls(SceneCVEmbed, {
    url: {
        type: ControlType.String,
        title: "URL do Currículo 3D",
        defaultValue: "https://SEU-DEPLOY.vercel.app/",
        placeholder: "https://matheus-scene-cv.vercel.app/",
    },
    defaultLang: {
        type: ControlType.Enum,
        title: "Idioma inicial",
        options: ["pt-BR", "en"],
        optionTitles: ["Português (BR)", "English"],
        defaultValue: "pt-BR",
    },
    forceRoom: {
        type: ControlType.Boolean,
        title: "Forçar 3D",
        defaultValue: false,
        enabledTitle: "Sempre 3D",
        disabledTitle: "Auto (Mobile = Texto)",
    },
    backgroundColor: {
        type: ControlType.Color,
        title: "Fundo",
        defaultValue: "#0b0a09",
    },
})
