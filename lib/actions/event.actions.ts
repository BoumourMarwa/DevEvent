'use server';

import Event from '@/database/event.model';
import connectDB from "@/lib/mongodb";

export const getSimilarEventsBySlug = async (slug: string) => {
    try {
        await connectDB();
        const event = await Event.findOne({ slug });

        return await Event.find({ _id: { $ne: event._id }, tags: { $in: event.tags } }).lean();
    } catch {
        return [];
    }
}
export async function getAllEvents() {
    await connectDB();

    const events = await Event.find()
        .sort({ createdAt: -1 })
        .lean();

    return JSON.parse(JSON.stringify(events));
}
export async function getEventBySlug(slug: string) {
    await connectDB();

    const event = await Event.findOne({
        slug: slug.trim().toLowerCase()
    }).lean();

    return event ? JSON.parse(JSON.stringify(event)) : null;
}