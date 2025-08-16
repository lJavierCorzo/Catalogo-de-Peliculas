<?php

namespace app\models;

use Yii;

/**
 * This is the model class for table "actor".
 *
 * @property int $actor_id
 * @property string $nombre
 * @property string $paterno
 * @property string|null $materno
 * @property string $fecha_nacimiento
 * @property int $signo_id
 * @property int $pais_id
 *
 * @property Ganador[] $ganadors
 * @property PActor[] $pActors
 * @property Pais $pais
 * @property Pelicula[] $peliculas
 * @property Premio[] $premios
 * @property Signo $signo
 */
class Actor extends \yii\db\ActiveRecord
{
    /**
     * {@inheritdoc}
     */
    public static function tableName()
    {
        return 'actor';
    }

    /**
     * {@inheritdoc}
     */
    public function rules()
    {
        return [
            [['nombre', 'paterno', 'fecha_nacimiento', 'signo_id', 'pais_id'], 'required'],
            [['fecha_nacimiento'], 'safe'],
            [['signo_id', 'pais_id'], 'integer'],
            [['nombre'], 'string', 'max' => 50],
            [['paterno', 'materno'], 'string', 'max' => 20],
            [['signo_id'], 'exist', 'skipOnError' => true, 'targetClass' => Signo::class, 'targetAttribute' => ['signo_id' => 'signo_id']],
            [['pais_id'], 'exist', 'skipOnError' => true, 'targetClass' => Pais::class, 'targetAttribute' => ['pais_id' => 'pais_id']],
        ];
    }

    /**
     * {@inheritdoc}
     */
    public function attributeLabels()
    {
        return [
            'actor_id' => 'Actor ID',
            'nombre' => 'Nombre',
            'paterno' => 'Paterno',
            'materno' => 'Materno',
            'fecha_nacimiento' => 'Fecha Nacimiento',
            'signo_id' => 'Signo ID',
            'pais_id' => 'Pais ID',
        ];
    }

    /**
     * Gets query for [[Ganadors]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getGanadors()
    {
        return $this->hasMany(Ganador::class, ['actor_id' => 'actor_id']);
    }

    /**
     * Gets query for [[PActors]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getPActors()
    {
        return $this->hasMany(PActor::class, ['actor_id' => 'actor_id']);
    }

    /**
     * Gets query for [[Pais]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getPais()
    {
        return $this->hasOne(Pais::class, ['pais_id' => 'pais_id']);
    }

    /**
     * Gets query for [[Peliculas]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getPeliculas()
    {
        return $this->hasMany(Pelicula::class, ['pelicula_id' => 'pelicula_id'])->viaTable('p_actor', ['actor_id' => 'actor_id']);
    }

    /**
     * Gets query for [[Premios]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getPremios()
    {
        return $this->hasMany(Premio::class, ['premio_id' => 'premio_id'])->viaTable('ganador', ['actor_id' => 'actor_id']);
    }

    /**
     * Gets query for [[Signo]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getSigno()
    {
        return $this->hasOne(Signo::class, ['signo_id' => 'signo_id']);
    }
}
