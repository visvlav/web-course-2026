import { NextResponse } from 'next/server';
import * as categoryModel from '@/lib/models/categoryModel';


export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const categories = categoryModel.getAll();

        return NextResponse.json(categories);
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: 'Не удалось получить категории' },
            { status: 500 }
        );
    }
}

export async function POST(request) {
    try {
        let body;

        try {
            body = await request.json();
        } catch {
            return NextResponse.json(
                { error: 'Некорректный JSON в теле запроса' },
                { status: 400 }
            );
        }

        const { name, type } = body;

        if (!name || typeof name !== 'string' || !name.trim()) {
            return NextResponse.json(
                { error: 'Название категории обязательно' },
                { status: 400 }
            );
        }

        if (!['income', 'expense'].includes(type)) {
            return NextResponse.json(
                { error: 'Тип категории должен быть income или expense' },
                { status: 400 }
            );
        }

        const category = categoryModel.create(name.trim(), type);

        return NextResponse.json(category, { status: 201 });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: 'Не удалось создать категорию' },
            { status: 500 }
        );
    }
}
