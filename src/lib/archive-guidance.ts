import type { ZipToolConfig } from './zip-tools';

export const ARCHIVE_INPUT_MIB = 100;

const guides: Record<string, [string, string, string, string]> = {
  'create-zip': [
    "Bundle a group of separate files into one download.",
    "Select the files to include and choose Convert to ZIP.",
    "Can I include two files with the same name?",
    "Rename one first. The ZIP uses the selected filenames as entry paths.",
  ],
  'unzip-zip': [
    "Recover the readable files from an unencrypted ZIP.",
    "Select a ZIP and choose Convert to Files. Save the resulting ZIP and extract it on your device.",
    "Why is the download another ZIP?",
    "The browser packages the extracted files together for one download. Empty directory entries are omitted.",
  ],
  'view-zip': [
    "Check filenames and expanded sizes before extracting a ZIP.",
    "Select the archive and choose View Archive to read its directory listing.",
    "What does the size beside a file mean?",
    "It is the expanded size. Reading sizes requires the browser to decompress the entries.",
  ],
  'edit-zip': [
    "Remove outdated files or add a replacement before sharing an archive.",
    "Open an unencrypted ZIP, edit its entry list, then save the modified ZIP.",
    "How do I replace an entry?",
    "Remove the old entry before adding a file with the same path. Keep the original archive until you check the result.",
  ],
  'merge-zip': [
    "Combine files from several ZIP archives into one package.",
    "Select the source archives, then convert and inspect the merged ZIP.",
    "What happens if the archives use the same file path?",
    "The merge stops to prevent overwriting a file. Rename one of the conflicting entries before retrying.",
  ],
  'split-zip': [
    "Divide a ZIP into numbered volumes for a transfer with a per-file size cap.",
    "Choose a volume size, split the archive, and save every numbered part.",
    "Can I extract just the second part?",
    "Keep every volume together and open the first part with a split-archive reader. An individual part may not be a complete ZIP.",
  ],
  'protect-zip': [
    "Create an encrypted ZIP for files you need to share.",
    "Select an unencrypted ZIP and enter a password before choosing Encrypt.",
    "How should I check the result?",
    "Open the output with an AES-capable ZIP reader and extract a file with your password. Keep the original until you have tested it.",
  ],
  'unlock-zip-file': [
    "Create a password-free copy of a ZIP you have permission to open.",
    "Select the encrypted ZIP, enter its current password, then save the unlocked copy.",
    "Can I recover a forgotten password?",
    "This operation requires the correct password. Anyone with access to the unlocked copy can read its contents.",
  ],
  'iso-to-zip': [
    "Extract readable files from a disc image for ordinary file sharing.",
    "Select an ISO image and download its filesystem contents as ZIP.",
    "Can the ZIP start a bootable disc?",
    "A ZIP contains extracted files. Boot records and the disc image layout are not reconstructed.",
  ],
  'rar-to-zip': [
    "Repackage a RAR so the recipient can use a ZIP reader.",
    "Select a complete, unencrypted RAR and convert its files to ZIP.",
    "Can I convert one volume of a multipart RAR?",
    "Use a complete archive. A single volume can be missing data required for extraction.",
  ],
  '7z-to-zip': [
    "Share the contents of a 7Z archive with a recipient who uses ZIP.",
    "Select an unencrypted 7Z archive and save the converted ZIP.",
    "Will the ZIP have the same size?",
    "The entries are compressed again with a different format. Size can increase even when the extracted contents match.",
  ],
  'tar-to-zip': [
    "Turn a TAR bundle into a ZIP for exchanging ordinary files.",
    "Open a TAR and download the extracted file tree as ZIP.",
    "Can I use the ZIP as a system backup?",
    "Keep the original TAR when ownership, device entries, links, or Unix permissions matter.",
  ],
  'zip-to-tar': [
    "Prepare a TAR of the files from a ZIP for a Unix workflow.",
    "Select the ZIP, convert, and inspect the resulting TAR before sharing.",
    "Why is the TAR larger?",
    "TAR groups files without applying compression. Choose a compressed TAR variant if transfer size matters.",
  ],
  'tar-gz-to-zip': [
    "Repackage a gzip-compressed TAR for a recipient using ZIP.",
    "Select the complete .tar.gz file. The converter decompresses the stream, opens the TAR, and writes the files into ZIP.",
    "Do I have to decompress the gzip stream first?",
    "Both layers are handled in the browser. Allow space for the expanded TAR and its contents.",
  ],
  'gz-to-zip': [
    "Place data from a gzip stream inside a ZIP.",
    "Select the .gz input. Download the ZIP and verify the names of its entries.",
    "Where does the extracted name come from?",
    "A standalone stream may have no stored filename. Inspect and rename the resulting entry if needed. Recognized TAR payloads are unpacked.",
  ],
  'zip-to-tar-gz': [
    "Package ZIP contents in a TAR compressed with gzip.",
    "Select a ZIP and convert the complete file tree. Save the .tar.gz download.",
    "What will a gzip decompressor produce?",
    "A TAR stream containing the archived files. Open that TAR to recover individual entries and folders.",
  ],
  'zip-to-gz': [
    "Package ZIP contents in a TAR compressed with gzip.",
    "Select a ZIP and convert the complete file tree. Save the .gz download.",
    "What will a gzip decompressor produce?",
    "A TAR stream containing the archived files. Open that TAR to recover individual entries and folders.",
  ],
  'tar-bz2-to-zip': [
    "Repackage a bzip2-compressed TAR for a recipient using ZIP.",
    "Select the complete .tar.bz2 file. The converter decompresses the stream, opens the TAR, and writes the files into ZIP.",
    "Do I have to decompress the bzip2 stream first?",
    "Both layers are handled in the browser. Allow space for the expanded TAR and its contents.",
  ],
  'bz2-to-zip': [
    "Place data from a bzip2 stream inside a ZIP.",
    "Select the .bz2 input. Download the ZIP and verify the names of its entries.",
    "Where does the extracted name come from?",
    "A standalone stream may have no stored filename. Inspect and rename the resulting entry if needed. Recognized TAR payloads are unpacked.",
  ],
  'zip-to-tar-bz2': [
    "Package ZIP contents in a TAR compressed with bzip2.",
    "Select a ZIP and convert the complete file tree. Save the .tar.bz2 download.",
    "What will a bzip2 decompressor produce?",
    "A TAR stream containing the archived files. Open that TAR to recover individual entries and folders.",
  ],
  'zip-to-bz2': [
    "Package ZIP contents in a TAR compressed with bzip2.",
    "Select a ZIP and convert the complete file tree. Save the .bz2 download.",
    "What will a bzip2 decompressor produce?",
    "A TAR stream containing the archived files. Open that TAR to recover individual entries and folders.",
  ],
  'tar-xz-to-zip': [
    "Repackage a XZ-compressed TAR for a recipient using ZIP.",
    "Select the complete .tar.xz file. The converter decompresses the stream, opens the TAR, and writes the files into ZIP.",
    "Do I have to decompress the XZ stream first?",
    "Both layers are handled in the browser. Allow space for the expanded TAR and its contents.",
  ],
  'xz-to-zip': [
    "Place data from a XZ stream inside a ZIP.",
    "Select the .xz input. Download the ZIP and verify the names of its entries.",
    "Where does the extracted name come from?",
    "A standalone stream may have no stored filename. Inspect and rename the resulting entry if needed. Recognized TAR payloads are unpacked.",
  ],
  'zip-to-tar-xz': [
    "Package ZIP contents in a TAR compressed with XZ.",
    "Select a ZIP and convert the complete file tree. Save the .tar.xz download.",
    "What will a XZ decompressor produce?",
    "A TAR stream containing the archived files. Open that TAR to recover individual entries and folders.",
  ],
  'zip-to-xz': [
    "Package ZIP contents in a TAR compressed with XZ.",
    "Select a ZIP and convert the complete file tree. Save the .xz download.",
    "What will a XZ decompressor produce?",
    "A TAR stream containing the archived files. Open that TAR to recover individual entries and folders.",
  ],
};

export function archiveGuidance(config: ZipToolConfig) {
  const [intro, instruction, question, answer] = guides[config.slug];
  const steps = [{ name: config.toolName, text: instruction }];
  const faqs = [{ question, answer }, { question: 'How large can each input be?', answer: `Choose files up to ${ARCHIVE_INPUT_MIB} MiB each. The expanded contents must also fit in browser memory.` }];
  return { intro, steps, faqs };
}

