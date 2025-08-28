import Link from 'next/link';

export function Footer() {
    return (
        <footer className="absolute bottom-4 w-full">
            <p className="text-sm text-center">
                <Link href="#" className="underline transition decoration-dashed text-primary underline-offset-8 hover:opacity-80">
                 &copy; 2025 DOC.DO Todos os direitos reservados.
                </Link>
            </p>
        </footer>
    );
};
