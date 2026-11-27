export const isProd = process.env.NODE_ENV === 'production';
export const baseUrl = isProd ? '/myblog' : '';

export function getAssetPath(path: string): string {
    // If the path is an external URL, return it as is
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }

    // In development, remove /myblog prefix
    if (!isProd) {
        return path.replace(/^\/myblog(?=\/|$)/, '');
    }

    // In production, return the path as is (with /myblog)
    return path;
}
