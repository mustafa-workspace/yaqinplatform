export default function Subtitle({ title, subtitle }: { title: string, subtitle: string }) {
    return (
        <div className="container mt-24">
            <div className="row">
                <div className="col-12">
                    <div className="p-8">
                        <h2 className="text-2xl font-bold">{title}</h2>
                        <p className="text-lg text-gray-500">{subtitle}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}