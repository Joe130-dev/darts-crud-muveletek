
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

export const UjDarts = () => {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [hiba, setHiba] = useState(null);

    // Új játékos adatainak elküldése
    const kuldesKezelo = async (event) => {
        event.preventDefault();
        setHiba(null);

        try {
            await axios.post("https://darts.sulla.hu/darts", {
                name: event.target.elements.name.value,
                birth_date: event.target.elements.birth_date.value,
                world_ch_won: Number(event.target.elements.world_ch_won.value),
                profile_url: event.target.elements.profile_url.value,
                image_url: event.target.elements.image_url.value
            });

            setShowModal(true);
        }
        catch (error) {
            setHiba(error);
            console.error("Hiba: ", error);
        }
    };

    return (
        <>
            <div className="p-5 content bg-ivory text-center">
                <h2>Új dartsjátékos felvétele</h2>

                {hiba && (
                    <div className="alert alert-danger">
                        Hiba történt a játékos mentése során!
                    </div>
                )}

                {/* Új játékos adatainak űrlapja */}
                <form onSubmit={kuldesKezelo}>

                    <div className="form-group row mb-3">
                        <label className="col-sm-3 col-form-label">
                            Játékos neve:
                        </label>
                        <div className="col-sm-9">
                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group row mb-3">
                        <label className="col-sm-3 col-form-label">
                            Születési idő:
                        </label>
                        <div className="col-sm-9">
                            <input
                                type="date"
                                name="birth_date"
                                className="form-control"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group row mb-3">
                        <label className="col-sm-3 col-form-label">
                            Nyert VB-k száma:
                        </label>
                        <div className="col-sm-9">
                            <input
                                type="number"
                                name="world_ch_won"
                                className="form-control"
                                min="0"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group row mb-3">
                        <label className="col-sm-3 col-form-label">
                            Profil URL-je:
                        </label>
                        <div className="col-sm-9">
                            <input
                                type="url"
                                name="profile_url"
                                className="form-control"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group row mb-3">
                        <label className="col-sm-3 col-form-label">
                            Kép URL-je:
                        </label>
                        <div className="col-sm-9">
                            <input
                                type="url"
                                name="image_url"
                                className="form-control"
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-success">
                        <i className="bi bi-send me-2"></i>
                        Küldés
                    </button>

                </form>
            </div>

            {/* Sikeres mentést jelző modális ablak */}
            {showModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    style={{ zIndex: 1055 }}
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">

                            <div className="modal-header bg-success text-white">
                                <h5 className="modal-title">
                                    Sikeres létrehozás!
                                </h5>
                            </div>

                            <div className="modal-body">
                                Az új dartsjátékos adatait sikeresen létrehoztuk!
                            </div>

                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-success"
                                    onClick={() => navigate("/")}
                                >
                                    Rendben
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
