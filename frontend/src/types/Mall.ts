export interface Mall{
    readonly id: string;
    name: string;
    location: string;
    about: string;
    imageUrl: string | null;
    imagePublicId: string | null;
    ownerId: string;
    createdAt: Date;
}