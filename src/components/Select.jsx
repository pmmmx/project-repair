export default function Select() {
    return (
        <select defaultValue="เลือกปัญหา" className="select
            w-full bg-white text-[#2A2A48] text-md font-bold rounded-2xl h-12 px-5 border-none shadow-sm focus:outline-none focus:ring-2 focus:ring-[#7670AC]">
            <option disabled={true}>เลือกปัญหา</option>
            <option>เครื่องปรับอากาศ</option>
            <option>โปรเจ็คเตอร์</option>
            <option>หลอดไฟ</option>
            <option>ชักโครก</option>
            <option>อ่างล้างมือ</option>
            <option>ตู้กดน้ำ</option>
            <option>โต๊ะเล็คเชอร์</option>
            <option>คอมพิวเตอร์</option>
        </select>
    );
}
