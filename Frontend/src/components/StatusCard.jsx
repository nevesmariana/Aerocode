export default function StatusCard({
    title,
    value,
}) {

    return (
        <div className="bg-[#171a20] border border-white/5 rounded-3xl p-6 hover:border-blue-500/40 transition-all">

            <p className="text-sm uppercase tracking-widest text-slate-400">
                {title}
            </p>

            <h2 className="text-5xl font-black mt-4 text-white">
                {value}
            </h2>

        </div>
    );
}