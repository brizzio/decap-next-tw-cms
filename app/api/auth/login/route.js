import { NextResponse } from 'next/server';
//import useFirebaseAuth from '@/hooks/useFirebaseAuth';

export const dynamic = 'force-dynamic';

export async function POST(req) {
    try {
        const { email, password } = await req.json();
        //const { login } = useFirebaseAuth();
        //const userCredential = await login(email, password);

        //return NextResponse.json({ user: userCredential.user }, { status: 200 });
        return NextResponse.json({ type:'login', user: email, password:password }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}
