<?php

namespace app\models;

use Yii;

/**
 * This is the model class for table "p_actor".
 *
 * @property int $pelicula_id
 * @property int $actor_id
 * @property int $rol_id
 *
 * @property Actor $actor
 * @property Pelicula $pelicula
 * @property Rol $rol
 */
class Papel extends \yii\db\ActiveRecord
{
    /**
     * {@inheritdoc}
     */
    public static function tableName()
    {
        return 'p_actor';
    }

    /**
     * {@inheritdoc}
     */
    public function rules()
    {
        return [
            [['pelicula_id', 'actor_id', 'rol_id'], 'required'],
            [['pelicula_id', 'actor_id', 'rol_id'], 'integer'],
            [['pelicula_id', 'actor_id'], 'unique', 'targetAttribute' => ['pelicula_id', 'actor_id']],
            [['pelicula_id'], 'exist', 'skipOnError' => true, 'targetClass' => Pelicula::class, 'targetAttribute' => ['pelicula_id' => 'pelicula_id']],
            [['actor_id'], 'exist', 'skipOnError' => true, 'targetClass' => Actor::class, 'targetAttribute' => ['actor_id' => 'actor_id']],
            [['rol_id'], 'exist', 'skipOnError' => true, 'targetClass' => Rol::class, 'targetAttribute' => ['rol_id' => 'rol_id']],
        ];
    }

    /**
     * {@inheritdoc}
     */
    public function attributeLabels()
    {
        return [
            'pelicula_id' => 'Pelicula ID',
            'actor_id' => 'Actor ID',
            'rol_id' => 'Rol ID',
        ];
    }

    /**
     * Gets query for [[Actor]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getActor()
    {
        return $this->hasOne(Actor::class, ['actor_id' => 'actor_id']);
    }

    /**
     * Gets query for [[Pelicula]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getPelicula()
    {
        return $this->hasOne(Pelicula::class, ['pelicula_id' => 'pelicula_id']);
    }

    /**
     * Gets query for [[Rol]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getRol()
    {
        return $this->hasOne(Rol::class, ['rol_id' => 'rol_id']);
    }
}
