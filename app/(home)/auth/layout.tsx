
export default function AuthLayout({
    children
}: {
    children: React.ReactNode;
}) {
    return (
        <div>

            <section className="bg-neutral-secondary">
                <div className="flex flex-col items-center justify-center px-4 py-8 mx-auto lg:px-0 sm:py-16 lg:py-24">
                    {children}
                </div>
            </section>

        </div>
    );
}