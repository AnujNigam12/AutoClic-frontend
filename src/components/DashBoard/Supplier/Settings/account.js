"use client";

export default function AccountSettings() {
    const settings = [
        {
            title: "Order Updates",
            desc: "Update your personal details and preferences",
            active: true,
        },
        {
            title: "Billing Address",
            desc: "Manage your billing address for invoices and payments",
        },
        {
            title: "Security Settings",
            desc: "Strengthen your account with advanced privacy and login controls.",
        },
        {
            title: "User Preferences",
            desc: "Customize your experience and data display settings",
        },
    ];

    return (
        <div className="mx-auto p-8 bg-white rounded-2xl shadow-md mt-10">
            <h2 className="text-2xl font-semibold text-gray-800">Account Settings</h2>
            <p className="text-gray-600 mt-1 mb-6">
                Manage your account preferences, system options, and platform configurations easily.
            </p>

            <div className="border border-yellow-500 border-2 rounded-xl overflow-hidden">
                {settings.map((item, index) => (
                    <div key={index}>
                        <div
                            className={`p-5 cursor-pointer transition-all m-3  
              ${item.active ? "bg-gray-100 rounded-lg" : "bg-white hover:bg-gray-50"}
            `}
                        >
                            <h3 className="font-medium text-gray-800">{item.title}</h3>
                            <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                        </div>

                        {/* Divider except last item */}
                        {index < settings.length - 1 && (
                            <div className="border-b border-yellow-500 mt-4"></div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
