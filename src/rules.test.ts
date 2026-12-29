import { describe, expect, test } from "bun:test";
import { breaches } from "./rules";

const found = (source: string, except?: string[]) =>
  breaches(source, except).map((b) => `${b.line} ${b.found}`);

describe("breaches", () => {
  test("spacing off the scale, whichever way it is written", () => {
    expect(found('<View className="p-4 px-7 -mx-2 md:gap-[18px] gap-x-[5px]" />')).toEqual([
      "1 px-7",
      "1 md:gap-[18px]",
      "1 gap-x-[5px]",
    ]);
    expect(found('"p-0 p-px gap-0.5 p-1.5 p-2.5 p-3.5 p-5 p-6 p-10 p-12 pt-16 mt-auto"')).toEqual(
      [],
    );
    expect(found('"p-7 p-9 p-11 pt-[52px]"')).toHaveLength(4);
  });

  test("corners the system does not have", () => {
    expect(found('"rounded-sm rounded-t-lg rounded-tl-none md:rounded-full"')).toEqual([]);
    expect(found('"rounded-2xl"\n"md:rounded-[28px] rounded rounded-t"')).toEqual([
      "1 rounded-2xl",
      "2 md:rounded-[28px]",
      "2 rounded",
      "2 rounded-t",
    ]);
  });

  test("colours, shadows, gradients, capitals and weights by hand", () => {
    const source =
      '"bg-[#eee] shadow-[0_1px_2px_#000] bg-gradient-to-r uppercase hover:font-semibold"';
    expect(found(source)).toHaveLength(5);
    expect(found('"bg-surface shadow-pop font-body-bold text-[13px]"')).toEqual([]);
  });

  test("an icon's size, over more than one line", () => {
    expect(found("<Ico of={Check} size={16} />\n<Icon\n  icon={X}\n  size={17}\n/>")).toEqual([
      "2 size={17}",
    ]);
    expect(found("<Face size={28} />")).toEqual([]);
  });

  test("comments and named exceptions are left alone", () => {
    expect(found("// a p-7 card\n/** rounded-2xl\n * gap-7 */")).toEqual([]);
    expect(found('"md:pl-[60px] pl-7"', ["md:pl-[60px]"])).toEqual(["1 pl-7"]);
  });
});
