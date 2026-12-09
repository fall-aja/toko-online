<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RupaKala — Halaman Vue</title>
    @if (file_exists(public_path('hot')))
        @php
            $hotUrl = trim(file_get_contents(public_path('hot')));
            $vitePort = parse_url($hotUrl, PHP_URL_PORT) ?: 5173;
            $viteScheme = request()->isSecure() ? 'https' : 'http';
            $viteOrigin = "{$viteScheme}://" . request()->getHost() . ":{$vitePort}";
            $viteClient = $viteOrigin . '/@' . 'vite/client';
        @endphp
        <script type="module" src="{{ $viteClient }}"></script>
        <script type="module" src="{{ $viteOrigin }}/resources/js/vue-app.js"></script>
    @else
        @vite(['resources/js/vue-app.js'])
    @endif
</head>
<body class="bg-[#faf9f6] text-stone-900 min-h-screen antialiased">
    <div id="vue-root"></div>
</body>
</html>
