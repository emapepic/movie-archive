import MediaDisplay from "@/components/MediaDisplay";

export default function Homepage() {
    return (
        <>
            <h1 className="page-title mb-6">Recently added</h1>
            <MediaDisplay orderBy="created_at" limit={5} showMediaType={true} showStatus={true} />
        </>
    );
}