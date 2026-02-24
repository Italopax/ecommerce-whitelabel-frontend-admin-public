export default function Error({ children }: { children: React.ReactNode }) {
    return (
    <p className="rounded-lg bg-[color-mix(in_oklab,#f87171_15%,transparent_85%)] px-3 py-2 text-sm text-[#991b1b]">
        {children}
    </p>
    )
}