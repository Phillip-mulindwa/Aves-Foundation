import { NextRequest, NextResponse } from 'next/server';
import { readFileSync, writeFileSync } from 'fs';
import path from 'path';

function loadForumData() {
  try {
    const filePath = path.join(process.cwd(), 'data', 'forum.json');
    const data = readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading forum data:', error);
    return [];
  }
}

function saveForumData(posts: any[]) {
  try {
    const filePath = path.join(process.cwd(), 'data', 'forum.json');
    writeFileSync(filePath, JSON.stringify(posts, null, 2));
  } catch (error) {
    console.error('Error saving forum data:', error);
  }
}

export async function GET() {
  try {
    const posts = loadForumData();
    return NextResponse.json(posts);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const posts = loadForumData();
    const newPost = {
      id: Date.now(),
      author: body.author || 'Anonymous',
      title: body.title || 'Untitled',
      content: body.content || '',
      tags: body.tags || [],
      created_at: new Date().toISOString(),
    };
    posts.unshift(newPost);
    saveForumData(posts);
    return NextResponse.json(newPost);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
