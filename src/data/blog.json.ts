

export async function getBlogList(): Promise<Blog[]> {
    try {
       
        
        const url = new URL(import.meta.env.GIST_URL || "https://gist.githubusercontent.com/dyLn-sys/e67f934c9a2fad5686818c76172a6843/raw/3612f050d709026ce4993beb8b56333f23e71129/Blog-post.json");
        url.searchParams.append('t', Date.now().toString());
        
        const response = await fetch(url.toString(), {
            headers: {
                'Accept': 'application/json',
                'Cache-Control': 'no-cache'
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log('✅ Datos recibidos:', Array.isArray(data) ? `${data.length} posts` : 'Objeto');
        
        // Transformar al tipo Blog CON id
        return data.map((item: any, index: number): Blog => ({
            id: item.id || `post-${index}`, // ⬅️ Genera id si no existe
            title: item.title || '',
            excerpt: item.excerpt || '',
            content: item.content || '',
            tags: Array.isArray(item.tags) ? item.tags : [item.tags || ''],
            createdAt: new Date(item.createdAt || item.date || Date.now()),
            published: item.published !== false,
        }));
        
    } catch (error) {
        console.error('❌ Error en getBlogList:', error);
        return getFallbackData();
    }
}

function getFallbackData(): Blog[] {
    return [
        {
            id: 'fallback-1',
            title: "Bienvenido al Blog",
            excerpt: "Este es un post de ejemplo",
            content: "Contenido de ejemplo mientras cargan los datos reales...",
            tags: ["bienvenida", "ejemplo"],
            createdAt: new Date(),
            published: true
        }
    ];
}