"use client";

import { useState, useEffect } from "react";

type Tag = {
  id: number;
  tag_name: string;
};

export default function Home() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [tagName, setTagName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchTags = async () => {
    const res = await fetch("/api/tag");
    const data = await res.json();
    setTags(data);
  };

  useEffect(() => {
    fetchTags();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tagName.trim()) return;

    if (editingId) {
      await fetch(`/api/tag/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag_name: tagName }),
      });
      setEditingId(null);
    } else {
      await fetch("/api/tag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag_name: tagName }),
      });
    }

    setTagName("");
    fetchTags();
  };

  const handleEdit = (tag: Tag) => {
    setTagName(tag.tag_name);
    setEditingId(tag.id);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("คุณแน่ใจหรือไม่ว่าต้องการลบ Tag นี้?")) return;
    
    await fetch(`/api/tag/${id}`, {
      method: "DELETE",
    });
    fetchTags();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          ระบบจัดการ Tag (CRUD)
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
          <input
            type="text"
            value={tagName}
            onChange={(e) => setTagName(e.target.value)}
            placeholder="พิมพ์ชื่อ Tag ที่นี่..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
          />
          <button
            type="submit"
            className={`px-6 py-2 rounded-lg text-white font-medium transition-colors ${
              editingId ? "bg-orange-500 hover:bg-orange-600" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {editingId ? "บันทึกการแก้ไข" : "เพิ่มข้อมูล"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setTagName("");
              }}
              className="px-4 py-2 bg-gray-400 hover:bg-gray-500 rounded-lg text-white"
            >
              ยกเลิก
            </button>
          )}
        </form>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="p-3 border-b border-gray-200">ID</th>
                <th className="p-3 border-b border-gray-200">ชื่อ Tag</th>
                <th className="p-3 border-b border-gray-200 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {tags.length > 0 ? (
                tags.map((tag) => (
                  <tr key={tag.id} className="hover:bg-gray-50">
                    <td className="p-3 border-b border-gray-200 text-gray-600">{tag.id}</td>
                    <td className="p-3 border-b border-gray-200 font-medium text-gray-800">{tag.tag_name}</td>
                    <td className="p-3 border-b border-gray-200 text-right">
                      <button
                        onClick={() => handleEdit(tag)}
                        className="text-sm bg-yellow-100 text-yellow-700 px-3 py-1 rounded hover:bg-yellow-200 mr-2"
                      >
                        แก้ไข
                      </button>
                      <button
                        onClick={() => handleDelete(tag.id)}
                        className="text-sm bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200"
                      >
                        ลบ
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="p-6 text-center text-gray-500">
                    ยังไม่มีข้อมูล Tag ในระบบ
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}