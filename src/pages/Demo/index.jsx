import { useEffect, useState } from "react";
import {
  Card,
  Text,
  Group,
  Badge,
  Grid,
  Select,
  TextInput,
  Title,
  Stack,
  Button,
  Modal,
  FileInput,
  Progress,
  Box,
  Center,
  Loader,
  ActionIcon,
} from "@mantine/core";
import {
  IconSearch,
  IconFilter,
  IconPlus,
  IconFileText,
  IconDownload,
  IconSchool,
  IconVideo,
  IconX,
} from "@tabler/icons-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../config/api";
import { API_URL } from "../../config";
import {
  showSuccessNotification,
  showErrorNotification,
} from "../../components/CustomToast";
import DemoVideoPlayer from "../../components/Demos/DemoVideoPlayer";
import GCSLoadingSkeleton from "../../components/Demos/GCSLoadingSkeleton";
import { useGCSUrl } from "../../hooks/useGCSUrl";
import { useAcademyStore } from "../../store/useStore";
import { useMemo } from "react";

const Demos = () => {
  const queryClient = useQueryClient();
  const [filterType, setFilterType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPdf, setSelectedPdf] = useState("");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [selectedDemoTitle, setSelectedDemoTitle] = useState("");
  const [openModal, setOpenModal] = useState(false);

  // GCS URL hooks
  const { url: pdfUrl, isLoading: isPdfLoading, error: pdfError } = useGCSUrl(selectedPdf, "document");
  const { url: videoUrl, isLoading: isVideoLoading, error: videoError } = useGCSUrl(selectedVideo?.url, "video");

  // Admin Upload States
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [docFile, setDocFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadingDemo, setUploadingDemo] = useState(null);
  const { user } = useAcademyStore();
  const isAdmin = user?.role === "admin" || user?.role === "super-admin";
  const [productFilter, setProductFilter] = useState("All");

  const { data: demos = [], isLoading } = useQuery({
    queryKey: ["demos"],
    queryFn: async () => {
      const res = await api.get(`${API_URL}/demo`);
      // return res.data.demos;
      return res.data.demos.filter(demo => demo.videoSrc);
    },
  });


  const addDemoMutation = useMutation({
    mutationFn: async () => {
      const formData = new FormData();
      formData.append("title", title);
      if (description) formData.append("description", description);
      if (videoFile) formData.append("file", videoFile);
      if (docFile) formData.append("document", docFile);

      await api.post(`${API_URL}/demo/add`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (e) => {
          const percent = Math.round((e.loaded * 100) / e.total);
          setUploadProgress(percent);
          if (percent === 100) setIsProcessing(true);
        },
      });
    },
    onSuccess: () => {
      showSuccessNotification("Demo uploaded successfully!");
      queryClient.invalidateQueries(["demos"]);
      setOpenModal(false);
      setUploadingDemo(null);
      resetForm();
    },
    onError: () => {
      showErrorNotification("Upload failed");
      setUploadProgress(0);
      setIsProcessing(false);
      setUploadingDemo(null);
    },
  });

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setVideoFile(null);
    setDocFile(null);
    setUploadProgress(0);
    setIsProcessing(false);
  };

  const getProductName = (title = "") => {
  const clean = title.replace(/\n/g, "").trim();

  if (clean.includes("I-Verify")) {
    return "I-Verify";
  }

  const parts = clean.split(/[-–—‒﹘⸺⸻]/);

  return parts[0]?.trim() || "Unknown Product";
};

  const productOptions = [
  { value: "All", label: "All Products" },
  ...Array.from(
    new Set(demos.map((demo) => getProductName(demo.title)))
  ).map((name) => ({
    value: name,
    label: name,
  })),
];

const filteredDemos =
  productFilter === "All"
    ? demos
    : demos.filter(
        (demo) => getProductName(demo.title) === productFilter
      );

  console.log(isAdmin,  "<=== isAdmin")
  console.log(demos)
  return (
    <Box p={{ base: "md", md: "xl" }} bg="#0a0a0a" mih="100vh">
      <Stack gap="xl">
        <Group justify="space-between" align="center">
          <Title order={1} c="white" fw={800} style={{ fontSize: "2.5rem" }}>
            Demos
          </Title>
          <Group justify="space-between" align="center" wrap="wrap" mb="lg">

  {/* LEFT FILTERS */}
  <Group gap="sm" wrap="wrap">

    {/* All Demos */}
    <Select
      data={[{ value: "all", label: "All Demos" }]}
      value={filterType}
      onChange={setFilterType}
      size="md"
      radius="xl"
      styles={{
        input: {
          background: "#141414",
          border: "1px solid #2A2A2A",
          color: "white",
          paddingLeft: 14,
          paddingRight: 14,
        },
        dropdown: { background: "#1a1a1a", borderColor: "#333" },
      }}
    />

    {/* Language Filter */}
    <Select
      placeholder="Language"
      data={[
        { value: "english", label: "English" },
        { value: "urdu", label: "Urdu" },
        { value: "arabic", label: "Arabic" },
      ]}
      size="md"
      radius="xl"
      clearable
      styles={{
        input: {
          background: "#141414",
          border: "1px solid #2A2A2A",
          color: "white",
          paddingLeft: 14,
          paddingRight: 14,
        },
        dropdown: { background: "#1a1a1a", borderColor: "#333" },
      }}
    />

<Select
  placeholder="Select Product"
  data={productOptions}
  value={productFilter}
  onChange={(value) => setProductFilter(value || "All")}
  size="md"
  radius="xl"
  clearable={false}
  styles={{
    input: {
      background: "#141414",
      border: "1px solid #2A2A2A",
      color: "white",
      paddingLeft: 14,
      paddingRight: 14,
    },
    dropdown: { background: "#1a1a1a", borderColor: "#333" },
  }}
/>

    {/* Industry Filter */}
    {/* Demo Type */}
    <Select
      value={filterType}
      onChange={setFilterType}
      data={[
        { value: "all", label: "Demo" },
        { value: "video", label: "Video" },
        { value: "document", label: "Document" },
      ]}
      size="md"
      radius="xl"
      styles={{
        input: {
          background: "#141414",
          border: "1px solid #2A2A2A",
          color: "white",
          paddingLeft: 14,
          paddingRight: 14,
        },
        dropdown: { background: "#1a1a1a", borderColor: "#333" },
      }}
    />
  </Group>

  {/* SEARCH BAR */}
  <TextInput
    placeholder="Search Demos"
    leftSection={<IconSearch size={16} />}
    radius="xl"
    size="md"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    styles={{
      input: {
        background: "#141414",
        border: "1px solid #2A2A2A",
        color: "white",
        width: 300,
      },
    }}
  />
</Group>

          {isAdmin && (
            <Button
              leftSection={<IconPlus size={22} />}
              onClick={() => setOpenModal(true)}
              size="lg"
              radius="lg"
            >
              Add New Demo
            </Button>
          )}
        </Group>

        {/* <Group justify="space-between" mb="xl" wrap="wrap">
      <Group gap="md">
        <Select
          data={[{ value: "all", label: "All Demos" }]}
          value="all"
          size="md"
          radius="lg"
          styles={{
            input: {
              background: "#141414",
              border: "1px solid #2A2A2A",
              color: "white",
              width: 150,
            },
            dropdown: { background: "#1a1a1a", borderColor: "#333" },
          }}
        />

        <Select
          value="all"
          size="md"
          radius="lg"
          data={["Language (4)", "English", "Hindi", "Arabic"]}
          styles={{
            input: {
              background: "#141414",
              border: "1px solid #2A2A2A",
              color: "white",
              width: 150,
            },
            dropdown: { background: "#1a1a1a", borderColor: "#333" },
          }}
        />

        <Select
          value="all"
          size="md"
          radius="lg"
          data={["Industry (6)", "Banking", "E-Commerce", "Education"]}
          styles={{
            input: {
              background: "#141414",
              border: "1px solid #2A2A2A",
              color: "white",
              width: 150,
            },
            dropdown: { background: "#1a1a1a", borderColor: "#333" },
          }}
        />

        <Select
          value="demo"
          size="md"
          radius="lg"
          data={["Demo", "Document", "Video"]}
          styles={{
            input: {
              background: "#141414",
              border: "1px solid #2A2A2A",
              color: "white",
              width: 150,
            },
            dropdown: { background: "#1a1a1a", borderColor: "#333" },
          }}
        />
      </Group>
       
      <TextInput
        placeholder="Search demos..."
        leftSection={<IconSearch size={16} />}
        radius="lg"
        size="md"
        styles={{
          input: {
            background: "#141414",
            border: "1px solid #2A2A2A",
            color: "white",
            width: 300,
          },
        }}
      />
    </Group> */}

        {/* Demos Grid */}
        {isLoading ? (
          <Center h={500}>
            <Loader size="xl" color="blue" />
          </Center>
        ) : filteredDemos.length === 0 ? (
          <Center h={500}>
            <Text c="dimmed" size="xl" ta="center">
              {searchTerm || filterType !== "all"
                ? "No demos match your search"
                : "No demos available yet"}
            </Text>
          </Center>
        ) : (
          <Grid gutter={30}>
            {uploadingDemo && (
              <Grid.Col span={{ base: 12, sm: 6, lg: 4 }}>
                <Card
                  radius="lg"
                  p="md"
                  bg="#121212"
                  style={{
                    border: "2px dashed #3b82f6",
                    boxShadow: "0 0 25px rgba(59, 130, 246, 0.3)",
                    animation: "pulse 2s infinite",
                  }}
                >
                  <Box
                    h={200}
                    style={{
                      borderRadius: 16,
                      background:
                        "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <Loader size={56} color="white" variant="dots" />
                    <Text
                      pos="absolute"
                      bottom={16}
                      c="white"
                      size="sm"
                      fw={600}
                      style={{ textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}
                    >
                      {isProcessing
                        ? "Processing..."
                        : `Uploading ${uploadProgress}%`}
                    </Text>
                  </Box>

                  <Text fw={700} size="xl" mt="md" c="white">
                    {uploadingDemo?.title || "Untitled Demo"}
                  </Text>

                  <Text c="gray.4" size="sm" mt={5}>
                    {isProcessing
                      ? "Finalizing your demo..."
                      : "Please wait while we upload your file"}
                  </Text>

                  <Button
                    fullWidth
                    mt="lg"
                    variant="light"
                    color="blue"
                    loading
                  >
                    Uploading...
                  </Button>
                </Card>
              </Grid.Col>
            )}
            {filteredDemos.map((demo) => (
              <Grid.Col span={{ base: 12, sm: 6, lg: 4 }} key={demo._id}>
                <Card
                  radius="lg"
                  p="md"
                  bg="#121212"
                  style={{
                    border: "1px solid #1f1f1f",
                    boxShadow: "0px 0px 20px rgba(0,0,0,0.4)",
                    transition: "0.3s",
                  }}
                  className="hover:-translate-y-2 hover:shadow-xl"
                >
                  {/* ================= Smart Thumbnail (Video ya PDF ke liye) ================= */}
                  {/* ================= SUPER CLEAN THUMBNAIL (Video + PDF) ================= */}
                  <Box
                    h={200}
                    style={{
                      borderRadius: 16,
                      overflow: "hidden",
                      position: "relative",
                      background: "#1e1e1e",
                      border: "1px solid #333",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                    }}
                  >
                    {/* VIDEO HAI? (YouTube ya Direct MP4) */}
                    {demo.videoSrc &&
                    (demo.videoSrc.ytId || demo.videoSrc.url) ? (
                      <>
                        {/* Thumbnail - YouTube se agar ytId hai, warna fallback gradient + icon */}
                        {demo.videoSrc.ytId ? (
                          <img
                            src={`https://img.youtube.com/vi/${demo.videoSrc.ytId}/maxresdefault.jpg`}
                            alt={demo.title}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                            onError={(e) => {
                              e.target.src =
                                "https://via.placeholder.com/480x360/1a1a1a/ffffff?text=Video+Preview";
                            }}
                          />
                        ) : (
                          /* Direct video ke liye fallback thumbnail (gradient + video icon) */
                          <Box
                            style={{
                              width: "100%",
                              height: "100%",
                              background:
                                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <svg
                              width="80"
                              height="80"
                              viewBox="0 0 24 24"
                              fill="white"
                              opacity="0.9"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </Box>
                        )}

                        {/* Play Icon Overlay - Har video ke liye */}
                        <Center
                          style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            background: "rgba(0,0,0,0.4)",
                          }}
                        >
                          <Box
                            bg="rgba(0,0,0,0.7)"
                            p={18}
                            style={{
                              borderRadius: "50%",
                              backdropFilter: "blur(6px)",
                            }}
                          >
                            <svg
                              width="56"
                              height="56"
                              viewBox="0 0 24 24"
                              fill="white"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </Box>
                        </Center>
                      </>
                    ) : demo.document ? (
                      <Box
                        style={{
                          width: "100%",
                          height: "100%",
                          background:
                            "linear-gradient(135deg, #e03131 0%, #c92a2a 100%)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Stack align="center" gap={8}>
                          <IconFileText
                            size={68}
                            color="white"
                            strokeWidth={1.8}
                          />
                          <Text size="md" c="white" fw={700}>
                            PDF
                          </Text>
                        </Stack>
                      </Box>
                    ) : (
                      <Center h="100%" style={{ background: "#222" }}>
                        <Text c="gray.5" size="lg" fw={500}>
                          No Preview
                        </Text>
                      </Center>
                    )}
                  </Box>

                  {/* ================= Tags Row ================= */}
                  {/* <Group gap={6} mt="md">
              <Badge color="blue" radius="lg" variant="light">
                CDN
              </Badge>
              <Badge color="gray" radius="lg" variant="light">
                English
              </Badge>
              <Badge color="pink" radius="lg" variant="light">
                Banking
              </Badge>
            </Group> */}

                  {/* ================= Title ================= */}
                  <Text fw={700} size="xl" mt="sm" c="white">
                    {demo.title}
                  </Text>

                  {/* ================= Description ================= */}
                  {/* <Text c="gray.5" size="sm" mt={5} lineClamp={3}>
              {demo.description ||
                "A multilingual AI agent powered by Alara streamlines the entire banking journey."}
            </Text> */}

                  {/* ================= View Buttons ================= */}
                  <Group mt="lg">
                    {demo.videoSrc && (
                      <Button
                        fullWidth
                        size="md"
                        radius="lg"
                        variant="gradient"
                        gradient={{ from: "#3b82f6", to: "#06b6d4" }}
                        onClick={() => {
                          setSelectedVideo(demo.videoSrc);
                          setSelectedDemoTitle(demo.title);
                        }}
                        style={{ cursor: "pointer" }}
                      >
                        Watch Demo
                      </Button>
                    )}

                    {demo.document && (
                      <Button
                        fullWidth
                        size="md"
                        radius="lg"
                        variant="light"
                        leftSection={<IconFileText size={18} />}
                        onClick={() => {
                          setSelectedPdf(demo.document.url);
                          setSelectedDemoTitle(demo.title);
                        }}
                      >
                        View PDF
                      </Button>
                    )}
                  </Group>
                </Card>
              </Grid.Col>
            ))}
          </Grid>
        )}
      </Stack>

      {/* PDF Viewer Modal - Redesigned */}
      <Modal
        opened={!!selectedPdf}
        onClose={() => {
          setSelectedPdf("");
          setSelectedDemoTitle("");
        }}
        size="xl"
        centered
        padding={0}
        styles={{
          root: {
            "& .mantine-Modal-overlay": {
              background: "rgba(0, 0, 0, 0.85)",
              backdropFilter: "blur(4px)",
            },
          },
          content: {
            background: "#0a0a0a",
            border: "1px solid #2a2a2a",
          },
          header: {
            background: "#111111",
            borderBottom: "1px solid #2a2a2a",
            padding: "1.5rem",
          },
        }}
        title={
          <Group justify="space-between" align="center" w="100%">
            <Group gap="md">
              <Box
                style={{
                  background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                  padding: "0.5rem",
                  borderRadius: "12px",
                }}
              >
                <IconFileText size={24} color="white" />
              </Box>
              <Stack gap={0}>
                <Text size="xl" fw={700} c="white">
                  Document Preview
                </Text>
                {selectedDemoTitle && (
                  <Text size="sm" c="dimmed" mt={4}>
                    {selectedDemoTitle}
                  </Text>
                )}
              </Stack>
            </Group>
            
          </Group>
        }
      >
        <Box
          style={{
            width: "100%",
            minHeight: "75vh",
            maxHeight: "85vh",
            background: "#000",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {isPdfLoading ? (
            <GCSLoadingSkeleton type="document" title="Loading document..." />
          ) : pdfError ? (
            <Center h="75vh">
              <Stack align="center" gap="md">
                <Text size="lg" c="red" fw={600}>
                  Failed to load document
                </Text>
                <Text size="sm" c="dimmed">
                  {pdfError.message || "Please try again later"}
                </Text>
                <Button
                  variant="light"
                  onClick={() => {
                    setSelectedPdf("");
                    setSelectedDemoTitle("");
                  }}
                >
                  Close
                </Button>
              </Stack>
            </Center>
          ) : pdfUrl ? (
            <>
              <iframe
                src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&statusbar=0&view=FitH,top&zoom=100`}
                title="PDF Preview"
                style={{
                  width: "100%",
                  height: "75vh",
                  border: "none",
                }}
                allowFullScreen
                onLoad={() => console.log("PDF loaded")}
              />
              <Group
                justify="center"
                p="md"
                style={{
                  background: "linear-gradient(to top, #111111 0%, transparent 100%)",
                  borderTop: "1px solid #2a2a2a",
                }}
              >
                <Button
                  size="lg"
                  leftSection={<IconDownload size={20} />}
                  onClick={() => window.open(pdfUrl, "_blank")}
                  variant="gradient"
                  gradient={{ from: "#3b82f6", to: "#06b6d4" }}
                  radius="lg"
                >
                  Download PDF
                </Button>
              </Group>
            </>
          ) : null}
        </Box>
      </Modal>

      {/* Admin Upload Modal */}
      {/* Admin Upload Modal - UPDATED WITH COURSE SELECTION */}
      {isAdmin && (
  <Modal
    opened={openModal}
    onClose={() => !addDemoMutation.isPending && setOpenModal(false)}
    title={<Title order={2} ta="center">Upload New Demo</Title>}
    centered
    size="lg"
  >
    <Stack gap="lg">
      {/* Demo Title */}
      <TextInput
        label="Demo Title"
        placeholder="Enter a catchy title"
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        size="lg"
        styles={{
          input: {
            background: "#141414",
            border: "1px solid #2A2A2A",
            color: "white",
            borderRadius: "12px",
            fontSize: "16px",
          },
          label: { color: "white", fontWeight: 600, marginBottom: 8 },
        }}
      />

      

      {/* Description */}
      <TextInput
        label="Description (Optional)"
        placeholder="Brief description..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        size="lg"
        styles={{
          input: {
            background: "#141414",
            border: "1px solid #2A2A2A",
            color: "white",
            borderRadius: "12px",
            fontSize: "16px",
          },
          label: { color: "#aaa", fontWeight: 500 },
        }}
      />

      {/* Video Upload - STYLED LIKE TEXTINPUT */}
      <FileInput
        label="Upload Video (MP4, MOV, etc.)"
        placeholder="Choose video file"
        accept="video/*"
        value={videoFile}
        onChange={setVideoFile}
        clearable
        size="lg"
        styles={{
          input: {
            background: "#141414",
            border: "1px solid #2A2A2A",
            color: videoFile ? "white" : "#888",
            borderRadius: "12px",
            fontSize: "16px",
            cursor: "pointer",
            padding: "14px 16px",
          },
          label: { color: "white", fontWeight: 600, marginBottom: 8 },
          placeholder: { color: "#888" },
        }}
      />

      {/* Document Upload - SAME STYLING */}
      <FileInput
        label="Upload Document (PDF, DOCX)"
        placeholder="Choose document file"
        accept=".pdf,.doc,.docx"
        value={docFile}
        onChange={setDocFile}
        clearable
        size="lg"
        styles={{
          input: {
            background: "#141414",
            border: "1px solid #2A2A2A",
            color: docFile ? "white" : "#888",
            borderRadius: "12px",
            fontSize: "16px",
            cursor: "pointer",
            padding: "14px 16px",
          },
          label: { color: "white", fontWeight: 600, marginBottom: 8 },
          placeholder: { color: "#888" },
        }}
      />

      {/* Upload Progress */}
      {addDemoMutation.isPending && (
        <Box>
          <Text size="sm" c="dimmed" mb={8}>
            {isProcessing ? "Finalizing upload..." : `Uploading: ${uploadProgress}%`}
          </Text>
          <Progress
            value={isProcessing ? 100 : uploadProgress}
            size="xl"
            color={isProcessing ? "yellow" : "blue"}
            striped={isProcessing}
            animate={isProcessing}
            radius="xl"
          />
        </Box>
      )}

      {/* Buttons */}
      <Group justify="flex-end" mt="md">
        <Button
          variant="outline"
          size="lg"
          onClick={() => setOpenModal(false)}
          disabled={addDemoMutation.isPending}
          radius="lg"
        >
          Cancel
        </Button>
        <Button
          size="lg"
          onClick={() => {
            setUploadingDemo({ title: title.trim() || "Untitled Demo" });
            addDemoMutation.mutate();
          }}
          loading={addDemoMutation.isPending}
          disabled={!title.trim()}
          radius="lg"
          gradient={{ from: "#3b82f6", to: "#06b6d4" }}
          variant="gradient"
        >
          Upload Demo
        </Button>
      </Group>
    </Stack>
  </Modal>
)}

      {/* Video Viewer Modal - Redesigned */}
      <Modal
        opened={!!selectedVideo}
        onClose={() => {
          setSelectedVideo(null);
          setSelectedDemoTitle("");
        }}
        size="xl"
        centered
        padding={0}
        styles={{
          root: {
            "& .mantine-Modal-overlay": {
              background: "rgba(0, 0, 0, 0.85)",
              backdropFilter: "blur(4px)",
            },
          },
          content: {
            background: "#0a0a0a",
            border: "1px solid #2a2a2a",
          },
          header: {
            background: "#111111",
            borderBottom: "1px solid #2a2a2a",
            padding: "1.5rem",
          },
        }}
        title={
          <Group justify="space-between" align="center" w="100%">
            <Group gap="md">
              <Box
                style={{
                  background: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)",
                  padding: "0.5rem",
                  borderRadius: "12px",
                }}
              >
                <IconVideo size={24} color="white" />
              </Box>
              <Stack gap={0}>
                <Text size="xl" fw={700} c="white">
                  Video Preview
                </Text>
                {selectedDemoTitle && (
                  <Text size="sm" c="dimmed" mt={4}>
                    {selectedDemoTitle}
                  </Text>
                )}
              </Stack>
            </Group>
          </Group>
        }
      >
        <Box
          style={{
            width: "100%",
            minHeight: "75vh",
            maxHeight: "85vh",
            background: "#000",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {isVideoLoading ? (
            <GCSLoadingSkeleton type="video" title="Loading video..." />
          ) : videoError ? (
            <Center h="75vh">
              <Stack align="center" gap="md">
                <Text size="lg" c="red" fw={600}>
                  Failed to load video
                </Text>
                <Text size="sm" c="dimmed">
                  {videoError.message || "Please try again later"}
                </Text>
                <Button
                  variant="light"
                  onClick={() => {
                    setSelectedVideo(null);
                    setSelectedDemoTitle("");
                  }}
                >
                  Close
                </Button>
              </Stack>
            </Center>
          ) : videoUrl ? (
            <DemoVideoPlayer
              videoUrl={videoUrl}
              height="75vh"
              title={selectedDemoTitle || "Demo Video"}
            />
          ) : null}
        </Box>
      </Modal>
    </Box>
  );
};

export default Demos;
