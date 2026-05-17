import React, { useReducer, useState } from "react";
import { toast } from "react-toastify";
import { createPost } from "../util/APIUtils";


const CreatePost = ({ currentUser, refetchPosts }) => {
  const initialState = {
    description: "",
    postType: "",
    fileUrl: [],
    userId: currentUser.id,
    keyValuePairs: []
  };
  const [keyValuePairs, setKeyValuePairs] = useState([{ key: "", value: "" }]);

  const handleKeyValuePairChange = (index, key, value) => {
    const updatedPairs = [...keyValuePairs];
    updatedPairs[index] = { key, value };
    setKeyValuePairs(updatedPairs);
  };

  const addKeyValuePair = () => {
    setKeyValuePairs([...keyValuePairs, { key: "", value: "" }]);
  };

  const removeKeyValuePair = (index) => {
    const updatedPairs = [...keyValuePairs];
    updatedPairs.splice(index, 1);
    setKeyValuePairs(updatedPairs);
  };

  const [post, setPost] = useReducer((prevState, newState) => {
    return { ...prevState, ...newState };
  }, initialState);

  const handleDescription = event => {
    setPost({ description: event.target.value });
  };

  const handleNutritionChange = event => {
    setPost({ nutritionalDetail: event.target.value });
  };
  const handleCategoryChange = event => {
    setPost({ postType: event.target.value });
  };

  const submitPost = async () => {
    const updatedPost = { ...post, additionalAttributes: keyValuePairs };
    if (!updatedPost.description) {
      toast("Post description is mandatory", { type: "error" });
      return;
    }
    if (!updatedPost.postType) {
      toast("Post Type is mandatory", { type: "error" });
      return;
    }
    // if (!(updatedPost.postType === "Current Workout Status" || updatedPost.postType === "Workout Plan")) {
    //   if (updatedPost.fileUrl.length === 0) {
    //     toast("Please attach at least 1 image", { type: "error" });
    //     return;
    //   }
    // }
    // if ((updatedPost.postType === "Current Workout Status" || updatedPost.postType === "Workout Plan")) {
    //   console.log(updatedPost)
    //   if (!updatedPost.additionalAttributes || updatedPost.additionalAttributes.length === 0) {
    //     toast("Please add at least one task", { type: "error" });
    //     return;
    //   }
    // }
    // if(updatedPost.postType === "Meal Plan"){
    //   if (!post.nutritionalDetail) {
    //     toast("Please Select Nutritional Details", { type: "error" });
    //     return;
    //   }
    // }

    try {
      const response = await createPost(updatedPost);
      if (response) {
        toast("Post successfully created!", { type: "success" });
        setPost({ ...initialState });
        refetchPosts();
      }
    } catch (error) {
      console.log(error);
      toast("Oops! Something went wrong.", { type: "error" });
    }
  };

  const handleImageChange = event => {
    if (!event.target.files) return;

    const files = Array.from(event.target.files);

    if (files.length > 4) {
      alert("Please select up to 4 images");
      return;
    }

    const imagePromises = files.map(file => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = event => resolve(event.target.result);
        reader.onerror = error => reject(error);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(imagePromises)
      .then(base64Images => {
        setPost({ fileUrl: base64Images });
      })
      .catch(error => {
        toast("Error converting images to base64:", { type: "error" });
      });
  };

  return (
    <>
      <div
        className="editor mx-auto w-10/12 flex flex-col text-black border rounded-lg border-gray-400 p-4 shadow-lg max-w-2xl">
        {/* Dropdown for selecting category */}
        <select
          onChange={handleCategoryChange}
          className="mb-4 p-2 rounded-lg bg-gray-300 text-black border border-gray-400 outline-none"
        >
          <option value="">Select Category</option>
          {/* <option value="Normal">Post</option>
          <option value="Current Workout Status">Current Workout Status</option> */}
          <option value="Workout Plan">Workout Plan</option>
          {/* <option value="Meal Plan">Meal Plan</option> */}
        </select>
        {(post.postType === "Meal Plan") && (
          <select
            onChange={handleNutritionChange}
            className="mb-4 p-2 rounded-lg bg-gray-300 text-black border border-gray-400 outline-none"
          >
            <option value="">Select Nutritional Details</option>
            <option value="Vegetation">Vegetation</option>
            <option value="Vegan">Vegan</option>
            <option value="Keto">Keto</option>
          </select>
        )}
        {(post.postType === "Current Workout Status" || post.postType === "Workout Plan") && (
          <div>
            <button onClick={addKeyValuePair} className="text-black text-left bg-gray-300 p-1 rounded-md mb-2">Add
              Steps
            </button>
            {keyValuePairs.map((pair, index) => (
              <div key={index} style={{ marginBottom: "10px" }}>
                <input
                  type="text"
                  value={pair.key}
                  onChange={(e) => handleKeyValuePairChange(index, e.target.value, pair.value)}
                  placeholder="Task"
                  className="p-2 mr-2 rounded-md border bg-gray-300 border-gray-400 outline-none"
                  style={{ width: "275px" }}
                />
                <input
                  type="text"
                  value={pair.value}
                  onChange={(e) => handleKeyValuePairChange(index, pair.key, e.target.value)}
                  placeholder="Description"
                  className="p-2 mr-2 rounded-md border bg-gray-300 border-gray-400 outline-none"
                  style={{ width: "275px" }}
                />
                <button onClick={() => removeKeyValuePair(index)}
                        className=" text-black bg-gray-300 p-1 rounded-md">remove
                </button>
              </div>
            ))}
          </div>
        )}
        <textarea
          onChange={handleDescription}
          value={post.description}
          className="description bg-gray-300 rounded-lg sec p-3 h-50 border text-black border-gray-400 outline-none"
          spellCheck="false"
          placeholder="Describe everything about here"
        ></textarea>
        <input
          id="attachments"
          value=""
          type="file"
          accept="image/*,video/*"
          onChange={handleImageChange}
          multiple
          className="hidden"
        />

        <div className="flex">
          {post.fileUrl.map((fileUrl, index) => {
            // Check if the URL is for an image or video
            const isImage = fileUrl.startsWith("data:image");
            const isVideo = fileUrl.startsWith("data:video");

            return (
              <div key={index} className="w-40 p-2">
                {isImage ? (
                  <img
                    src={fileUrl}
                    className="w-full h-auto"
                    alt={`Selected image ${index + 1}`}
                  />
                ) : isVideo ? (
                  <video
                    controls
                    autoPlay
                    muted
                    className="w-full h-auto"
                    loop
                  >
                    <source src={fileUrl} type="video/mp4" />
                    {/* Assuming MP4 format */}
                    Your browser does not support the video tag.
                  </video>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="icons flex text-gray-500 m-2">
          <label htmlFor="attachments">
            <div
              type="button"
              className="inline-flex justify-center p-2 text-gray-500 rounded-lg cursor-pointer hover:text-gray-300 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none"
                   stroke="#827d7d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path
                  d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
              </svg>
              <span className="sr-only">Upload Files</span>
            </div>
          </label>
          <div className="count ml-auto">
            <div className="buttons flex">
              <div
                onClick={submitPost}
                className="rounded-md p-1 px-4 font-semibold cursor-pointer text-white bg-gray-700 ml-auto"
              >
                Post
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreatePost;
