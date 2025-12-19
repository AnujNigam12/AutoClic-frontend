'use client'
import { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const permissionsData = [
  {
    title: "Users",
    items: ["View Users", "Add Users", "Edit Users", "Delete Users"],
  },
  {
    title: "Orders",
    items: ["View Orders", "Manage Orders", "Export Orders"],
  },
  {
    title: "Products",
    items: ["View Products", "Add Products", "Edit Products", "Delete Products"],
  },
  {
    title: "RFQs",
    items: ["View RFQs", "Create RFQs"],
  },
  {
    title: "Reports",
    items: ["View Reports", "Export Reports"],
  },
];

export default function RoleInformation() {
  const router = useRouter();
  const [roleName, setRoleName] = useState("");
  const [loading, setLoading] = useState(false);
  const [description, setDescription] = useState("");
  const token = typeof window !== "undefined" ? localStorage.getItem("Token") : null;

  // boolean matrix for checkboxes
  const [permissions, setPermissions] = useState(
    permissionsData.map((group) => group.items.map(() => false))
  );

  // Toggle individual checkbox
  const togglePermission = (groupIndex, itemIndex) => {
    const updated = [...permissions];
    updated[groupIndex][itemIndex] = !updated[groupIndex][itemIndex];
    setPermissions(updated);
  };

  // Select All
  const toggleSelectAll = (groupIndex) => {
    const allSelected = permissions[groupIndex].every((x) => x);
    const updated = [...permissions];
    updated[groupIndex] = updated[groupIndex].map(() => !allSelected);
    setPermissions(updated);
  };

  // Convert boolean matrix to permission strings for backend
  const buildPermissionsPayload = () => {
    return permissionsData
      .map((group, groupIndex) => {
        const selected = group.items.filter(
          (_, itemIndex) => permissions[groupIndex][itemIndex]
        );

        return {
          group: group.title,
          permission: selected,
        };
      })
      .filter(groupObj => groupObj.permission.length > 0);
  };

  // Save Role API
  const handleSaveRole = async () => {
    if (!roleName.trim()) {
      return alert("Role name is required");
    }

    const formattedPermissions = buildPermissionsPayload();

    const payload = {
      name: roleName,
      description,
      permissions: formattedPermissions,
    };

    console.log("Sending payload:", payload);

    try {
      setLoading(true);

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/addRole/create`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success) {
        console.log(data)
        toast.success("Role added successfully!");
        router.push("/dashboard/Buyer/roleList")
        setRoleName("");
        setDescription("");
        setPermissions(permissionsData.map((g) => g.items.map(() => false)));
      } else {
        console.log(data.message)
        toast.error(data.message || "Something went wrong");
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-black">
      {/* Role Information */}
      <div className="w-full max-w-7xl mx-auto bg-white rounded-2xl shadow-md p-6 md:p-8">
        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Role Information
        </h2>

        {/* Name Field */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter Role name"
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Description Field */}
        <div className="mb-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Role Description <span className="text-gray-500">(optional)</span>
          </label>

          <textarea
            rows="4"
            maxLength="200"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description the role’s purpose and responsibilities"
            className="w-full border border-orange-300 rounded-lg px-4 py-2 
                     focus:outline-none focus:ring-2 focus:ring-orange-400"
          ></textarea>
        </div>

        {/* Character count */}
        <p className="text-sm text-gray-500">
          {description.length}/200 characters
        </p>
      </div>

      {/* Permissions */}
      <div className="max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-sm mt-8">
        <h2 className="text-xl font-semibold mb-6">Permissions</h2>

        <div className="space-y-6">
          {permissionsData.map((group, groupIndex) => (
            <div
              key={group.title}
              className="border border-[#EB9000] rounded-lg p-5 bg-white shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-gray-800">{group.title}</h3>

                <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={permissions[groupIndex].every((x) => x)}
                    onChange={() => toggleSelectAll(groupIndex)}
                    className="h-4 w-4 text-yellow-500 rounded border-gray-300 focus:ring-yellow-500"
                  />
                  Select All
                </label>
              </div>

              <div className="space-y-3">
                {group.items.map((item, itemIndex) => (
                  <label
                    key={item}
                    className="flex items-center gap-2 cursor-pointer text-sm text-gray-700"
                  >
                    <input
                      type="checkbox"
                      checked={permissions[groupIndex][itemIndex]}
                      onChange={() => togglePermission(groupIndex, itemIndex)}
                      className="h-4 w-4 text-yellow-500 rounded border-gray-300 focus:ring-yellow-500"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4 mt-8">
          <button className="px-5 py-2 border border-gray-400 text-gray-700 rounded-lg hover:bg-gray-100">
            Cancel
          </button>

          <button
            onClick={handleSaveRole}
            className="px-5 py-2 bg-[#EB9000] text-white rounded-lg hover:bg-yellow-600">
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                Saving ...
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                Save Role
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
