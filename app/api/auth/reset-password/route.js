import { NextResponse } from 'next/server';
//import firebase from '@/lib/firebase';

export const dynamic = 'force-dynamic';

export async function POST(req) {
    try {
        const { email, password } = await req.json();
        //const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);

        //return NextResponse.json({ user: userCredential.user }, { status: 201 });
        return NextResponse.json({ type:'reset-password', user:email, password:password}, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
    }
}