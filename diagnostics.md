# Checking graphics in a Hyper-V guest

These are read-only examples of the checks behind my [interactive workstation](https://munir-a-khan.github.io/#troubleshooting). I adapted them from a Windows PowerShell repair script I wrote with AI assistance. I’ve left out local paths, machine names and all steps that change the guest or host.

## 1. Host driver

First I identified the display driver in use on the physical Windows machine. The INF file gave me a way to distinguish the active package from older versions on disk.

```powershell
Get-CimInstance -ClassName Win32_PnPSignedDriver |
    Where-Object { $_.DeviceClass -eq 'DISPLAY' } |
    Select-Object DeviceName, DriverVersion, InfName
```

Microsoft documents these properties in [Win32_PnPSignedDriver](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/whqlprov/win32-pnpsigneddriver).

## 2. GPU detection

I checked what Windows could see inside the guest.

```powershell
Get-CimInstance -ClassName Win32_VideoController |
    Select-Object Name, DriverVersion, Status
```

The Radeon was listed. The question was whether the guest could actually use Direct3D. I opened the [DirectX Diagnostic Tool](https://support.microsoft.com/en-us/windows/hardware/display-graphics/which-version-of-directx-is-on-your-pc) inside the VM. The Render tab showed that acceleration was unavailable.

## 3. Hyper-V and the guest

My first repair found 43 matching files. It missed files whose installed names differed from their names in the driver package. I used Windows’ [driver-to-file associations](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/whqlprov/win32-pnpsigneddrivercimdatafile) on the host to identify those differences. This example shows the registered paths for one driver package.

```powershell
function Get-DisplayDriverFiles {
    param([Parameter(Mandatory)][string] $InfName)
    $driver = @(Get-CimInstance -ClassName Win32_PnPSignedDriver |
        Where-Object { $_.DeviceClass -eq 'DISPLAY' -and $_.InfName -eq $InfName })
    if ($driver.Count -ne 1) {
        throw 'Choose a package with exactly one matching display device.'
    }
    Get-CimAssociatedInstance -InputObject $driver[0] -Association Win32_PnPSignedDriverCIMDataFile |
        Select-Object -ExpandProperty Name | Sort-Object -Unique
}
```

My repair script separately checked that the VM was off and its disk was detached. It preserved the installed names of 32-bit and 64-bit files. In my case the revised copy included 58 files. That count is specific to this machine and driver package.

## 4. Application test

To check the virtual adapter from the host, I used [Get-VMGpuPartitionAdapter](https://learn.microsoft.com/en-us/powershell/module/hyper-v/get-vmgpupartitionadapter?view=windowsserver2025-ps).

```powershell
function Get-GuestGpuCount {
    param([Parameter(Mandatory)][string] $VMName)
    $vm = @(Get-VM | Where-Object { $_.Name -eq $VMName })
    if ($vm.Count -ne 1) { throw 'Choose one virtual machine.' }
    @(Get-VMGpuPartitionAdapter -VM $vm[0]).Count
}
```

One adapter was expected. My final check was to start the guest and sign in to Warframe again. That worked. The successful sign-in verified the user task. It doesn’t establish which change restored it or give a new Direct3D measurement.

## About the model

The [workstation renderer](workstation-model.js) illustrates the diagnostic layers. It runs locally in the browser using Three.js with a [Canvas fallback](workstation-fallback.js). [The page controls](troubleshoot.js) connect each layer to its diagnostic note. The model has no access to your computer’s driver or VM settings.
