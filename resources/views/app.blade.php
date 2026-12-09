<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RupaKala - Toko Online &amp; Kurasi Busana</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,500;1,6..72,600;1,6..72,700&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    @if (file_exists(public_path('hot')))
        @php
            $hotUrl = trim(file_get_contents(public_path('hot')));
            $vitePort = parse_url($hotUrl, PHP_URL_PORT) ?: 5173;
            $viteScheme = request()->isSecure() ? 'https' : 'http';
            $viteOrigin = "{$viteScheme}://" . request()->getHost() . ":{$vitePort}";
            $viteClient = $viteOrigin . '/@' . 'vite/client';
            $viteRefresh = $viteOrigin . '/@' . 'react-refresh';
        @endphp
        <script type="module">
            import RefreshRuntime from '{{ $viteRefresh }}'
            RefreshRuntime.injectIntoGlobalHook(window)
            window.$RefreshReg$ = () => {}
            window.$RefreshSig$ = () => (type) => type
            window.__vite_plugin_react_preamble_installed__ = true
        </script>
        <script type="module" src="{{ $viteClient }}"></script>
        <link rel="stylesheet" href="{{ $viteOrigin }}/resources/css/app.css" />
        <script type="module" src="{{ $viteOrigin }}/resources/js/app.jsx"></script>
    @else
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @endif
    <style>
        body {
            font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            background-color: #faf9f6;
            color: #1c1917;
        }
        .font-serif-italic {
            font-family: 'Newsreader', serif;
            font-style: italic;
        }
    </style>
</head>
<body class="bg-[#faf9f6] text-stone-900 min-h-screen antialiased selection:bg-stone-900 selection:text-stone-50">
    <div id="root"></div>
</body>
</html>
