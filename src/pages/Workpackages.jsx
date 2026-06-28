import StatsCard from "../components/StatsCard";
import DataTable from "../components/DataTable";
import Button from '@mui/material/Button';
import Calculation from "../components/Calculation";
import { Dropdown } from "../components/Dropdown";


export default function Workpackages() {
    return (
        <>
            <div className="flex justify-between mb-4">
                <div className="font-center flex gap-1">
                    <Dropdown label="Projekt" data={['Muster', 'Muster']} />
                    {/* <select className="border rounded-md border-gray-400 py-2 px-3  w-48">
                        <option value="Projekt: Muster">Projekt: Muster</option>
                        <option value="otherOption">Other option</option>
                    </select> */}
                    <Dropdown label="Filter" data={['Vergabeeinheit', 'Vergabeeinheit']} />
                    <Dropdown label="Sortierung" data={['WP', 'Wbg']} />
                    <Dropdown label="Variante" data={['Wohnen', 'Muster']} />
                </div>
                <div className=" flex gap-3 font-center py-3 ">
                    <Button variant="contained">Exportieren</Button>
                    <Button variant="contained">+ Variante</Button>
                </div>
            </div>
            {/* Stats */}
            <div
                className="
                  flex
                  grid-cols-1
                  sm:grid-cols-2
                  lg:grid-cols-4
                  gap-4
                "
            >
                <StatsCard title="Prognose" value="22,350 €" subTitle="– 390 € unter Budget" color="#1D9E75" />
                <StatsCard title="Budget" value="22,740 €" subTitle="12 Workpackages" />
                <StatsCard title="Ausgaben IST" value="0 €" subTitle="0 % verbraucht" />
                <StatsCard title="Risikopuffer" value="2,000 €" subTitle="ø 19 % Eintritt" color="#BA7517" />
            </div>

            {/* Table */}
            <DataTable />

            {/* aktion  */}
            <div className="flex gap-4">
                <Dropdown label="Aktion" data={['Kopieren', 'delete']} />
                <Button sx={{my:'10px'}} variant="contained">Ausführen</Button>
            </div>

            {/* footer */}
            <div className="flex my-5 gap-3 ">
                <div className="w-4/6 ">
                    <Calculation name="Kalkulation" />
                </div>
                <div className="w-2/6">
                    <Calculation name="Parameter" />
                </div>
            </div>
        </>
    )
}
