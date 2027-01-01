import { useState } from "react";
import { supabase } from "../lib/supabase";
import "./MemoryForm.css";

export default function MemoryForm() {
  const [formData, setFormData] = useState({
    traveller_name: "",
    destination: "",
    travel_date: "",
    story: "",
  });

  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Keep the form element, so we can reset it after saving
    const form = e.currentTarget;

    console.log("1. Form submitted");

    if (!photo) {
      setMessageType("error");
      setMessage("Please upload a travel photo.");
      return;
    }

    if (photo.size > 5 * 1024 * 1024) {
      setMessageType("error");
      setMessage("Photo must be smaller than 5 MB.");
      return;
    }

    if (!photo.type.startsWith("image/")) {
      setMessageType("error");
      setMessage("Please select a valid image.");
      return;
    }

    setLoading(true);
    setMessage("");
    setMessageType("");

    try {
      // STEP 1: Upload photo
      const fileExt = photo.name.split(".").pop().toLowerCase();
      const fileName = `${crypto.randomUUID()}.${fileExt}`;
      const uploadedFilePath = `memories/${fileName}`;

      console.log("2. Starting Supabase photo upload...");
      console.log("Bucket: memory-photos");
      console.log("File path:", uploadedFilePath);

      const { data: uploadData, error: uploadError } =
        await supabase.storage
          .from("memory-photos")
          .upload(uploadedFilePath, photo, {
            cacheControl: "3600",
            upsert: false,
            contentType: photo.type,
          });

      if (uploadError) {
        console.error("PHOTO UPLOAD ERROR:", uploadError);
        throw uploadError;
      }

      console.log("3. Photo uploaded successfully:", uploadData);

      // STEP 2: Get public photo URL
      const { data: imageData } = supabase.storage
        .from("memory-photos")
        .getPublicUrl(uploadedFilePath);

      const imageUrl = imageData.publicUrl;

      console.log("4. Public image URL:", imageUrl);

      // STEP 3: Save memory details (no .select() here)
      console.log("5. Saving memory details to database...");

      const { error: insertError } = await supabase
        .from("memories")
        .insert({
          traveller_name: formData.traveller_name.trim(),
          destination: formData.destination.trim(),
          travel_date: formData.travel_date,
          story: formData.story.trim(),
          image_url: imageUrl,
          status: "pending",
        });

      if (insertError) {
        console.error("DATABASE INSERT ERROR:", insertError);
        throw insertError;
      }

      console.log("6. Memory saved successfully");

      // STEP 4: Show success message
      setMessageType("success");
      setMessage(
        "Your travel memory has been submitted for approval! ❤️"
      );

      // STEP 5: Reset form
      setFormData({
        traveller_name: "",
        destination: "",
        travel_date: "",
        story: "",
      });

      setPhoto(null);

      form.reset();

    } catch (error) {
      console.error("SUPABASE SUBMISSION ERROR:", error);

      setMessageType("error");
      setMessage(
        `Submission failed: ${error.message || "Something went wrong."}`
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="memory-form-section" id="share-memory">
      <div className="memory-form-container">

        <span className="memory-form-label">
          SHARE YOUR JOURNEY
        </span>

        <h2>
          Pin Your <em>Memory.</em>
        </h2>

        <p>
          Every journey leaves a story. Share yours with the
          BEPARWAH RAAHI community.
        </p>

        <form onSubmit={handleSubmit}>

          <label>
            Your Name
            <input
              type="text"
              name="traveller_name"
              placeholder="Enter your name"
              value={formData.traveller_name}
              onChange={handleChange}
              maxLength={80}
              required
            />
          </label>

          <label>
            Destination
            <input
              type="text"
              name="destination"
              placeholder="Where did you travel?"
              value={formData.destination}
              onChange={handleChange}
              maxLength={120}
              required
            />
          </label>

          <label>
            Travel Date
            <input
              type="date"
              name="travel_date"
              value={formData.travel_date}
              onChange={handleChange}
              max={new Date().toISOString().split("T")[0]}
              required
            />
          </label>

          <label>
            Your Story
            <textarea
              name="story"
              placeholder="Tell us about your unforgettable journey..."
              value={formData.story}
              onChange={handleChange}
              maxLength={1000}
              rows={5}
              required
            />
          </label>

          <label>
            Upload Your Travel Photo
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => {
                setPhoto(e.target.files?.[0] || null);
                setMessage("");
                setMessageType("");
              }}
              required
            />
          </label>

          {photo && (
            <p className="selected-photo">
              Selected: {photo.name}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Uploading Your Memory..." : "Submit Your Memory +"}
          </button>

          {message && (
            <p
              className={`memory-message ${messageType}`}
              role="status"
            >
              {message}
            </p>
          )}

        </form>
      </div>
    </section>
  );
}
